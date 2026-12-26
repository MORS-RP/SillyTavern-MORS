import { connectRedBird, refreshRedBird } from './redbird.js';
import { configure, context, selection, setManual } from './library.js';
import { editorEntry, setWorldMode, withWorlds } from './worlds.js';
import { showChatPreset } from './presets.js';

const tag = 'mors-manual';
const controls = new Set();
const nativeSelector = 'select[name="entryStateSelector"]';

export function renderManualControls() {
    const s = selection();
    const effective = withWorlds(s);
    for (const control of controls) control.render(s, effective);
    refreshRedBird();
}

/** One control for ST's cloned row template and RedBird's expanded entry. */
export function connectManual({ report, refresh, onToggle, onMode }) {
    const { eventSource, eventTypes } = context();
    class ManualControl extends HTMLElement {
        // Also used by the earlier, separately patched RedBird 0.7.4 builds.
        static entry(name, uid) {
            return editorEntry(name, uid);
        }

        static change(name, uid, mode) {
            const entry = editorEntry(name, uid);
            if (!entry || entry.manual === (mode === 'manual')) return;
            const chat = context().getCurrentChatId();
            return setWorldMode(name, uid, mode).then(() => {
                if (mode !== 'manual' && chat && chat === context().getCurrentChatId() && selection().manual.includes(entry.ref)) {
                    setManual(entry.ref, false);
                }
                onMode();
                return true;
            }).catch(error => {
                report(error);
                document.dispatchEvent(new Event('mors-world-modes'));
            }).finally(renderManualControls);
        }

        connectedCallback() {
            if (this.closest('#entry_edit_template')) return;
            const row = this.closest('.world_entry[uid]');
            this.book = this.dataset.world ?? row?.querySelector('[data-current-world]')?.dataset.currentWorld;
            this.uid = Number(this.dataset.uid ?? row?.getAttribute('uid'));
            if (!this.book || !Number.isInteger(this.uid)) return;
            this.select = row?.querySelector(nativeSelector);
            this.select?.addEventListener('input', this.chooseMode, true);
            controls.add(this);
            const s = selection();
            this.render(s, withWorlds(s));
        }

        disconnectedCallback() {
            controls.delete(this);
            this.select?.removeEventListener('input', this.chooseMode, true);
        }

        chooseMode = () => {
            const select = this.select;
            if (!editorEntry(this.book, this.uid)) return;
            const manual = select.value === 'manual';
            ManualControl.change(this.book, this.uid, manual ? 'manual' : select.value === 'constant' ? 'always' : 'triggered');
            if (manual) {
                // Let ST's original handler reset its constant/vector flags on the actual editor data.
                select.value = 'normal';
                queueMicrotask(renderManualControls);
            } else {
                this.hidden = true;
            }
        };

        render(s, effective) {
            const entry = editorEntry(this.book, this.uid);
            if (this.select) {
                const option = this.select.querySelector('option[value="manual"]');
                if (entry && !option) {
                    const manual = new Option('✋ Manual', 'manual');
                    manual.title = 'Activate this entry manually for each chat.';
                    this.select.add(manual);
                }
                if (!entry) option?.remove();
                if (entry?.manual) this.select.value = 'manual';
                else if (this.select.value === 'manual') this.select.value = 'normal';
            }
            this.hidden = !entry?.manual;
            if (this.hidden) return;
            const attached = effective.enabled && effective.books.includes(entry.fileId);
            const disabled = entry.disabled || this.closest('.world_entry')?.classList.contains('disabledWIEntry');
            const state = !s.hasChat ? 'no-chat' : disabled ? 'disabled' : !attached ? 'attach' : 'ready';
            const viaMors = state === 'attach' && Boolean(context().chatMetadata.world_info);
            const action = !viaMors ? 'Link book to this chat' : !s.enabled && (s.preset || s.books.some(id => id !== entry.fileId))
                ? 'Enable MORS and link this book' : 'Link through MORS';
            if (this.dataset.state !== state || (state === 'attach' && this.action !== action)) {
                this.dataset.state = state;
                this.replaceChildren();
                if (state === 'attach') {
                    const button = document.createElement('button');
                    button.type = 'button';
                    button.className = 'menu_button mors-attach';
                    this.action = action;
                    button.textContent = action;
                    button.onclick = () => this.attach().catch(report);
                    this.append(button);
                } else if (state !== 'ready') {
                    this.textContent = state === 'disabled' ? 'Enable the entry first.' : 'Open a chat to activate this entry.';
                } else {
                    const label = document.createElement('label');
                    label.className = 'checkbox_label';
                    const input = document.createElement('input');
                    input.type = 'checkbox';
                    input.onchange = () => {
                        const current = editorEntry(this.book, this.uid);
                        const settings = withWorlds(selection());
                        if (current?.manual && !current.disabled && settings.enabled && settings.books.includes(current.fileId)) {
                            setManual(current.ref, input.checked);
                            onToggle(current.ref, input.checked);
                        }
                        renderManualControls();
                    };
                    label.append(input, document.createTextNode('Active in this chat'));
                    this.append(label);
                }
            }
            const input = this.querySelector('input');
            if (input) input.checked = s.manual.includes(entry.ref);
        }

        async attach() {
            const entry = editorEntry(this.book, this.uid);
            const s = selection();
            if (!entry?.manual || !s.hasChat || entry.disabled) return;
            const ctx = context();
            // The native chat link has a single slot. Never replace a different book.
            if (!ctx.chatMetadata.world_info) {
                ctx.chatMetadata.world_info = this.book;
                ctx.saveMetadataDebounced();
                document.querySelectorAll('.chat_lorebook_button').forEach(button => button.classList.add('world_set'));
                await eventSource.emit(eventTypes.WORLDINFO_SETTINGS_UPDATED);
            } else {
                configure({ enabled: true, books: [...new Set([...s.books, entry.fileId])] });
                await showChatPreset();
                await refresh();
            }
            renderManualControls();
        }
    }

    customElements.define(tag, ManualControl);
    connectRedBird(ManualControl.change, report);
    // ST clones the header for each entry, including after pagination and sorting.
    const addControl = select => {
        if (!select.parentElement.querySelector(tag)) select.after(document.createElement(tag));
    };
    document.querySelectorAll('#entry_edit_template ' + nativeSelector + ', #world_popup_entries_list ' + nativeSelector).forEach(addControl);
    for (const type of [eventTypes.CHAT_CHANGED, eventTypes.WORLDINFO_UPDATED, eventTypes.WORLDINFO_SETTINGS_UPDATED]) {
        eventSource.on(type, renderManualControls);
    }
    renderManualControls();
    document.dispatchEvent(new Event('mors-world-modes'));
}
