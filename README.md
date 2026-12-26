# MORS for SillyTavern

Import MORS presets and lorebooks into SillyTavern, edit them in **Prompt Manager** and **World Info**, and export your changes as MORS files. Open **Trace** on a reply to see which blocks ran, which lore entries matched and how the preset's variables changed.

Requires **SillyTavern 1.20.1 or later**. Supports Chat Completion, Text Completion and optional RedBird Toolbox integration. Version 0.12.1 bundles [mors-js](https://github.com/MORS-RP/mors-js) 0.2.1 and Logic 0.3.0. It reads MORS Preset 0.1, Lore 0.1 and 0.2, and Trace 0.3.

## Install or update

In SillyTavern, open **Extensions → Install extension** and paste this URL.

```text
https://github.com/MORS-RP/SillyTavern-MORS
```

Leave the branch field blank, install and reload SillyTavern. Use SillyTavern's extension manager to check for updates.

**Upgrading from 0.11.0** — Open **Extensions → Manage extensions**, click **Update** next to MORS and reload the page. Existing presets and books stay in your library. Earlier replies saved one list of capture operations. The extension replays that list as one batch in memory, preserving the original messages and traces. New captures keep their rule names and individual errors. Older extension versions cannot replay this new format.

**Manual installation** is also available. Download the extension ZIP from the [latest release](https://github.com/MORS-RP/SillyTavern-MORS/releases/latest) and extract it into your profile's extensions directory. The default path from your SillyTavern root is `data/default-user/extensions/SillyTavern-MORS/manifest.json`. Substitute your profile name if needed. To update a ZIP installation, replace the files in the same folder. Keep only one copy of the extension.

## Try it in a chat

1. Open a character chat. Import your files through **Extensions → MORS → Import MORS** or drop them onto the MORS panel. You can start with the [Night Harbor preset](examples/harbour.preset.mors.json) and [Harbor and Lighthouse lorebook](examples/harbour.lore.mors.json).
2. Select the preset, check **Enable in this chat** and choose any lorebooks to use.
3. Type a test message and click **Preview** to check the assembled prompt before sending anything to the model.

The extension's controls, messages and bundled examples are in English regardless of the SillyTavern language. Imported titles, descriptions, prompts and lore stay in their original language.

The extension runs in a browser with WebAssembly and module workers. It needs no server plugin or separate dependency installation. If you use a reverse proxy, allow the local modules, WASM and workers in its content security policy. Use HTTPS or localhost for full Trace recording.

## Browse variables by scope

Click any group heading to expand or collapse its list. **This chat** starts open and **This turn** starts closed. **Global** and **Stable picks** have their own groups. The heading counts distinct variables. Each view remembers your open groups until you reload SillyTavern. Collapsing a group keeps any text you are editing.

**Recorded state** groups a variable's snapshots, reads, writes and captures in a single row. Expand it to inspect the details for that generation. **Preset options** appears when the trace includes options. The filter opens groups with matches, shows the match count and restores your layout when cleared.

With a MORS preset, State 0.1 supports capture rules on user messages as well as replies. **Shared state** in a recorded trace shows values owned by linked Lore 0.2 books, including entry effects. Recording preferences apply to those values too.

**Current variables** and the State panel list all declared turn variables with their starting values. They reset for every generation. To inspect how they changed during a particular turn, open **Recorded state → This turn**. Only variables accessed or written during that generation appear there.

## Edit variables from a message

1. Click the **View MORS Trace** icon in the message actions. On a continued reply, choose the generation you want to inspect.
2. Open **State → Edit variables**. The editor loads current values from the preset used for that trace. If you have switched presets, select the original preset first.
3. Open **This chat** or **Global**, expand a variable, change its value and click **Save value**. Use **Restore default** to reset that variable. Save each change before switching fields or tabs.
4. Click **Done editing** to hide the editor. The next generation uses your saved changes.

**Current variables** shows live data even if Trace recording hides text. Opening the State tab alone keeps that data hidden. **Recorded state** shows the historical snapshot, staged changes, captures and writes for the selected generation. Editing from an older report updates the current state and leaves the original Trace and its JSON download intact.

| Scope | Where the change applies |
| --- | --- |
| `chat.*` | The current chat and imported preset. The edit attaches to the last message's active swipe, including when you open Trace on an earlier message. The editor displays the target message number. |
| `global.*` | All chats using this copy of the preset in your profile. The preset can read these values. Only you can change them. |
| `turn.*` | Temporary values created during prompt assembly. These and stable `pick` results are read-only in the viewer. |

Text fields accept multiline text. For lists and maps use JSON, such as `["tea", "honey"]`. Check **JSON** to enter a literal `null` or change the value type of an `any` field. The editor validates each value against the preset declaration. If the chat, source message, swipe or preset changes while editing, reopen the report.

You can also use **Extensions → MORS → State · Preset memory**, including in a new chat. State S2 replays the selected swipes in order and applies manual edits after the message's captures. Deleting a message removes its edits. Branches inherit changes up to the fork. In an empty chat, manual edits set the starting state.

Editing reply text normally preserves its earlier captures. To replace them, put the desired tags in the reply, then select that reply in the panel's State section and click **Reprocess reply**. Reprocessing without tags removes the previous captures for that reply. A failed capture keeps the previous result.

### Try it with Ship's Log

Import `examples/state.preset.mors.json`. A reply containing `[PORT: Rhodes] [CARGO: honey]` updates the port and cargo. Open its Trace, set `chat.port` to `Malta` and save. Change `global.ship` to `Aurora`. The next prompt uses the new port and ship name. The visit counter advances with each committed turn and the boatswain's name comes from a stable pick.

## Trace and privacy

Open the icon with three connected dots on a MORS message to see its report. Use the filter to narrow the current section.

- **Prompt** shows the MORS message sequence, roles, sources and trimmed history before SillyTavern's final request formatting. Counts on individual rows are estimates.
- **Blocks** and **Lore** show what ran, what was skipped and why. **State** shows changes during assembly and after the reply.
- **Reply** shows input to captures and the stored and displayed results. **Events** and **Diagnostics** show available activity and warnings.
- **JSON** and **Download Trace** give you the engine's Trace 0.3 document for one generation as `.trace.mors.json`. Local annotations about later edits stay with the chat.

User messages have processing events. With a native preset and MORS lorebooks you get a lore activation report. Older messages can show only data that was saved at the time. Switching swipes selects the corresponding report.

**Traces travel with chat exports.** In **Extensions → MORS → Trace · Message reports**, recording is on by default. Text and book keys are hidden by default. Identifiers, lengths, numeric values and fingerprints can still appear. Enable text or book keys independently for future messages in all chats. Text may include private history, cards, variables and reasoning supplied to the extension. Review the chat before sharing it. Disabling Trace preserves earlier records and State continues to work.

The extension stores reports in `extra.mors_st.traces` and the matching swipe. Large records use gzip when available. Each record is limited to 32 MiB before compression. If a trace cannot be recorded, the reply and normal MORS state are still saved.

## Styled replies and reasoning

Try [Ember Card](examples/display.preset.mors.json). Import it, enable MORS in the chat and generate a reply. You should see a bordered card with a gradient flame and a **Notes** disclosure. If the provider returns visible reasoning, its own card appears in the reasoning panel. The sample uses a single display transform and needs no external resources.

Engine 0.2.1 filters display markup before passing it to SillyTavern. It supports inline styles, style blocks, details, tables and inline SVG. SillyTavern applies its own Markdown and HTML policies. **Forbid external media** can block external CSS resources. SillyTavern scopes stylesheet selectors to message bodies (`.mes_text`), which share that scope. Give classes distinctive names and use inline styling for reasoning. An enabled native preset regex can apply a converted rule again after MORS.

Only new or refreshed display results use the new renderer. Updating preserves saved messages and traces. Like the reply display, formatted reasoning can be cached in the message and its swipe even when Trace text is off. Check exported chats before sharing. MORS uses the stored text for history.

## Presets and Prompt Manager

The native **Presets** import button accepts `.mors.json`, `.mors` and `.preset`. Choose **MORS · Night Harbor** or use `/preset MORS · Night Harbor`. Selecting a MORS preset enables it for the open chat. Each API has its own menu. Entries link to your profile library and require the extension. Name collisions get numbered. Deleting an entry from Presets removes the link for that API. Reimport the file to restore it.

In Chat Completion, open **Prompt Manager** or **RedBird → Preset → Prompts**. Toggle blocks for the current chat, expand a row or use the pencil to edit, and drag to reorder. Text, titles, roles, positioning and order apply to all chats using that library copy. The original source file stays unchanged. Source blocks insert data from the card, history and lore. Use `{{ source }}` to wrap source text in a MORS Logic template. Use **Preview** for MORS token counts.

**Preset options** supports toggles, text, numbers and single or multiple choices. The engine evaluates `when` conditions at assembly time. **Apply sampling and reply limit** applies supported numeric settings and can reduce the reply budget. Otherwise SillyTavern's settings apply. Configure your connection and model in SillyTavern.

Selecting a native preset returns prompt assembly to SillyTavern. Enabled MORS lorebooks can still contribute entries. **Enable in this chat** controls the preset and books selected through the panel. World Info links work independently.

## World Info and RedBird

Import `.mors.json`, `.mors` or `.lore` through **World Info**. For plain `.json` MORS files or multiple files, use **Import MORS** in the extension. Native JSON imports keep their usual behavior.

Use a **MORS preset** for Lore 0.2 books that depend on persistent State, including conditions, effects and captures. With a native SillyTavern preset, lore activation runs without a State host. World Info preserves Lore 0.2 fields when you edit ordinary entry text. Edit State declarations and rules in the source file.

- Open **World Info → MORS · book name** or **RedBird → Lorebook → Switch**. Edit titles, keys, text, positions and activation settings. Create, duplicate or delete entries as usual. These changes apply to the shared library copy. Edit MORS-specific fields in the source format.
- Link a book globally, to the chat, character or persona, or through the MORS panel. Overlapping links activate the book only once. The engine handles keywords, regular expressions, secondary keys, recursion, groups, probability, timers, depth and budgets.
- Choose **Manual** in the World Info status menu or RedBird trigger controls. Link the book if prompted. Check **Active in this chat** to request the entry. Manual mode belongs to the book and ignores keyword matches. The activation checkbox belongs to the current chat. In RedBird, **Manual** above the list lets you search and switch entries together.
- Removing a World Info copy keeps the MORS library document. Use the pencil on the MORS panel to restore its link. Deleting a library book also removes its linked World Info copy.

MORS adds its own controls to RedBird at runtime. RedBird updates leave the extension files intact. If RedBird changes its editor layout, use World Info or the MORS panel until the integration is updated.

Try `examples/harbour.preset.mors.json` with `examples/harbour.lore.mors.json`. Preview a message mentioning the lighthouse, then activate **Storm warning** manually. A reply containing `[WEATHER: rain]` stores the weather for the next turn and strips the tag from the displayed text.

## Export and storage

| Document | SillyTavern | RedBird | Download |
| --- | --- | --- | --- |
| Preset | Presets → Export preset | Preset → … → Export preset | `.preset.mors.json` |
| Lorebook | World Info → Export | Lorebook → … → Export | `.lore.mors.json` |

Use the full preset export to keep block edits, options, enabled flags, prompt order and supported sampling or context settings. Current option values become defaults in the file. Check text options before sharing. The preset carries declarations, defaults and rules. Chat history, live variables, picks, credentials and connection settings stay out of this export. Lorebooks keep edits and Manual mode. Chat bindings and manual activation checkboxes stay local. The engine validates the document before download.

Import accepts UTF-8 JSON with a supported `format` and `version`. Your server stores library copies in `user/files/mors-*.json` and an index in profile settings. Chat metadata holds selections and options. Message data can include captures, manual edits, activations and text before tag removal, even when Trace text is hidden.

Deleting a library file affects all chats that use it. Clearing extension data removes the library and profile settings. Import only trusted files. Presets control the text sent to your selected model. The extension does not execute imported JSON as JavaScript or call an external generation service directly.

## Generation and context limits

Replies, continuations, regenerations and swipes use MORS. Quiet requests, impersonation and SillyTavern's internal token checks retain their usual handling. Text Completion uses the active Instruct template or speaker names. Prefill support depends on the model.

If a prompt exceeds the budget, check **Preview**. A context of 32,000 with 4,096 reserved for the reply leaves 27,904 tokens before other overhead. Chat Completion uses the SillyTavern server's counter when available. Otherwise the engine estimates about one token per four characters. Provider counts may differ.

MORS trims history and examples according to the preset without deleting messages. If the prompt still does not fit, lower the reply reserve or disable optional blocks. Check card size and active lore as well. If you see a warning about `<% … %>`, those templates are sent as literal text. When converting a preset with multiple editions, use the SillyTavern source.

## Development

The release includes the runtime and examples. The source project also includes tests and packaging scripts. Use Node.js 24 to run the tests. The bundled engine is ready to use. To rebuild it, use a built checkout of [mors-js at the pinned revision](https://github.com/MORS-RP/mors-js/tree/86a5e1634b7b259a3f2f4772e80a235a3ac7410c) for the vendor step.

```sh
npm run vendor -- ../mors-js
npm test
npm run test:browser -- /path/to/SillyTavern
MORS_TEST_EDIT=1 npm run test:browser -- /path/to/SillyTavern
MORS_TEST_DISPLAY=1 npm run test:browser -- /path/to/SillyTavern
npm run pack:extension
```

Browser tests use Playwright from the sibling mors-js checkout, Chromium, Git, tar and a SillyTavern Git checkout with dependencies installed. Set `MORS_JS` and `CHROMIUM_PATH` if needed. Tests use a temporary profile, a loopback server and simulated generation responses. Set `MORS_TEST_REDBIRD=1` to include a local RedBird Toolbox installation. Override its location with `MORS_REDBIRD_DIR`. You can also set `MORS_TEST_LOCALE` and `MORS_TEST_PRESET`. Packaging uses `zip` and writes the archive to `release`.

The extension is licensed under Apache-2.0. See `vendor/engine` and `vendor/logic` for component licenses. The examples are dedicated to the public domain under CC0.
