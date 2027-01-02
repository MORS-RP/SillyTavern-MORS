<h1 align="center">
  <img src="examples/images/night-harbor.svg" alt="MORS for SillyTavern" width="100%">
</h1>

<p align="center">
  <a href="#install-or-update">Install</a> ·
  <a href="#try-it-in-a-chat">Quick start</a> ·
  <a href="#guided-tour">Screenshots</a> ·
  <a href="#examples">Examples</a> ·
  <a href="#reference">Reference</a> ·
  <a href="https://github.com/MORS-RP/SillyTavern-MORS/releases">Releases</a>
</p>

Use [MORS](https://mors-rp.org) presets and lorebooks in SillyTavern. Edit blocks in **Prompt Manager**, control lore in **World Info**, and export your changes as MORS files. Open **Trace** on a reply to see how MORS built the prompt and which variables changed.

Works with **SillyTavern 1.20.1+** in **Chat Completion** and **Text Completion**. [RedBird Toolbox](https://github.com/RebBirdTD/SillyTavern-RedBird-Tools) is optional. The engine runs in your browser and needs no server plugin.

## Install or update

Open **Extensions → Install extension** in SillyTavern and paste the repository URL.

```text
https://github.com/MORS-RP/SillyTavern-MORS
```

Leave the branch blank, install and reload the page. For updates, open **Extensions → Manage extensions**, click **Update** next to MORS and reload.

<details>
<summary>Manual installation, browser requirements and upgrades from 0.11.0</summary>

Download the extension ZIP from the [latest release](https://github.com/MORS-RP/SillyTavern-MORS/releases/latest) and extract it into your profile's extensions directory. The default path from your SillyTavern root is `data/default-user/extensions/SillyTavern-MORS/manifest.json`. Substitute your profile name if needed. To update a ZIP installation, replace the files in the same folder. Keep only one copy of the extension.

Use a browser with WebAssembly and module workers. If you use a reverse proxy, allow local modules, WASM and workers in its content security policy. Use HTTPS or localhost for full Trace recording.

**Upgrading from 0.11.0** preserves your library, messages and traces. Earlier replies saved one list of capture operations. The extension replays that list as one batch in memory. New captures keep their rule names and individual errors. Older extension versions cannot replay this new format.

</details>

## Try it in a chat

Start with [Night Harbor](examples/harbour.preset.mors.json) and [Harbor and Lighthouse](examples/harbour.lore.mors.json). On GitHub, open each file and click **Download raw file**.

1. Open a character chat and go to **Extensions → MORS**. Drop both files onto the panel or select **Import MORS**.
2. Choose **Night Harbor**, check **Enable in this chat** and select **Harbor and Lighthouse**. Leave **Storm warning** unchecked.
3. Enter `Has the ferry reached the lighthouse?` in **Test message** and click **Preview**. You can inspect the prompt without sending anything to the model.

<details>
<summary>See the MORS panel and SillyTavern's Prompt Manager</summary>

<p align="center">
  <img src="examples/images/panel.png" width="46%" alt="MORS panel with Night Harbor, the weather option, the Harbor and Lighthouse book and the test message">
  <img src="examples/images/prompt-manager.png" width="43%" alt="SillyTavern Prompt Manager with eleven editable Night Harbor blocks and their toggles">
</p>

</details>

## Guided tour

### Why did two out of three entries match?

Send the same question in chat. On the reply, click the three connected dots (**View MORS Trace**) and open **Lore**. The word *lighthouse* matches a keyword. *Ferry* matches a pattern that also accepts *ferries*. The storm stays out until you decide to bring it in.

<p align="center">
  <img src="examples/images/trace-lore.png" width="760" alt="Trace shows the lighthouse keyword and ferry pattern matched. The storm was skipped because manual activation was not requested.">
</p>

> **Traces are saved with the chat.** Text and book keys are hidden by default. For the level of detail shown here, enable both in **Extensions → MORS → Trace · Message reports** before sending a test message. This setting applies to future messages in all chats. [Review what gets exported](#trace-and-privacy).

### Bring in a storm

Open **World Info → MORS · Harbor and Lighthouse → Storm warning**. The entry already uses **Manual**. Check **Active in this chat** and preview the same question again. Now the prompt also tells the model that the harbormaster closed the anchorage until dawn.

In Chat Completion, open **Prompt Manager** to edit the preset's eleven blocks. Try turning off **Track the weather** and compare the previews. You can make both changes in RedBird too.

<p align="center">
  <a href="examples/images/presets.png"><img src="examples/images/presets.png" width="49%" alt="RedBird Preset editor with the main Night Harbor block expanded for editing"></a>
  <a href="examples/images/manual-entry.png"><img src="examples/images/manual-entry.png" width="49%" alt="RedBird Lorebook editor with Storm warning set to Manual and Active in this chat checked"></a>
</p>

<p align="center"><em>RedBird Toolbox · Select either screenshot to enlarge it.</em></p>

### Remember the weather

With **Track the weather** on, a reply ending in `[WEATHER: rain]` sets `chat.weather` to `rain`. Night Harbor removes the tag from the message and uses the new weather in the next prompt.

<details>
<summary>Compare the original reply and the stored message in Trace</summary>

<p align="center">
  <img src="examples/images/trace-reply.png" width="760" alt="The Reply tab shows the WEATHER tag in the model output and the same prose without the tag in stored text. The forecast rule matched once.">
</p>

</details>

### Change a variable from a reply

Import [Ship's Log](examples/state.preset.mors.json) and select it for the chat. A reply containing `[PORT: Rhodes] [CARGO: honey]` sets the current port to Rhodes and adds honey to the hold.

To start the next scene in Malta, open **View MORS Trace → State → Edit variables → This chat** on the reply. Expand `chat.port`, enter `Malta` and click **Save value**. The next prompt uses Malta. The original report still shows Rhodes.

<p align="center">
  <img src="examples/images/state-editor.png" width="680" alt="State editor in the message Trace with chat.port saved as Malta, alongside Save value and Restore default">
</p>

## Examples

| Download | What to try |
| --- | --- |
| [Night Harbor](examples/harbour.preset.mors.json) | Switch between brief and detailed replies, set the language and track the weather. |
| [Harbor and Lighthouse](examples/harbour.lore.mors.json) | Compare a keyword, a regular expression and a manual entry in the same book. |
| [Ship's Log](examples/state.preset.mors.json) | Capture a port and cargo, count visits and keep the same boatswain across turns. |
| [Ember Card](examples/display.preset.mors.json) | Turn a plain reply into a card with an inline SVG flame and collapsible notes. |

<p align="center">
  <img src="examples/images/card.png" width="490" alt="Ember Card renders a short reply about the ferry in a bordered card with a flame and an expandable Notes section.">
</p>

## Reference

The interface and examples are in English. Imported titles, descriptions, prompts and lore keep their original language.

<details>
<summary>Presets and Prompt Manager</summary>

The native **Presets** import button accepts `.mors.json`, `.mors` and `.preset`. Choose **MORS · Night Harbor** or use `/preset MORS · Night Harbor`. Selecting a MORS preset enables it for the open chat. Chat Completion and Text Completion each have their own preset menu. Entries link to your profile library and require the extension. Name collisions get numbered. Deleting an entry from Presets removes the link for that API. Reimport the file to restore it.

In Chat Completion, open **Prompt Manager** or **RedBird → Preset → Prompts**. Toggle blocks for the current chat, expand a row or use the pencil to edit, and drag to reorder. Text, titles, roles, positioning and order apply to all chats using that library copy. The original source file stays unchanged. Source blocks insert data from the card, history and lore. Use `{{ source }}` to wrap source text in a MORS Logic template. Use **Preview** for MORS token counts.

Use **Preset options** for toggles, text, numbers and single or multiple choices. The engine evaluates `when` conditions at assembly time. **Apply sampling and reply limit** applies supported numeric settings and can reduce the reply budget. Otherwise SillyTavern's settings apply. Configure your connection and model in SillyTavern.

Selecting a native preset returns prompt assembly to SillyTavern. Enabled MORS lorebooks can still contribute entries. **Enable in this chat** controls the preset and books selected through the panel. World Info links work independently.

</details>

<details>
<summary>World Info and RedBird</summary>

Import `.mors.json`, `.mors` or `.lore` through **World Info**. For plain `.json` MORS files or multiple files, use **Import MORS** in the extension. Native JSON imports keep their usual behavior.

Use a **MORS preset** for Lore 0.2 books that depend on persistent State, including conditions, effects and captures. With a native SillyTavern preset, lore activation runs without persistent State. World Info preserves Lore 0.2 fields when you edit ordinary entry text. Edit State declarations and rules in the source file.

- Open **World Info → MORS · book name** or **RedBird → Lorebook → Switch**. Edit titles, keys, text, positions and activation settings. Create, duplicate or delete entries as usual. These changes apply to the shared library copy. Edit MORS-specific fields in the source format.
- Link a book globally, to the chat, character or persona, or through the MORS panel. Overlapping links activate the book only once. The engine handles keywords, regular expressions, secondary keys, recursion, groups, probability, timers, depth and budgets.
- Choose **Manual** in the World Info status menu or RedBird trigger controls. Link the book if prompted. Check **Active in this chat** to request the entry. Manual mode belongs to the book and ignores keyword matches. The activation checkbox belongs to the current chat. In RedBird, **Manual** above the list lets you search and switch entries together.
- Removing a World Info copy keeps the MORS library document. Use the pencil on the MORS panel to restore its link. Deleting a library book also removes its linked World Info copy.

MORS adds its own controls to RedBird at runtime. RedBird updates leave the extension files intact. If RedBird changes its editor layout, use World Info or the MORS panel until the integration is updated.

</details>

<details>
<summary>State · Variable groups and recorded values</summary>

Click any group heading to expand or collapse its list. **This chat** starts open and **This turn** starts closed. **Global** and **Stable picks** have their own groups. The headings count distinct variables. Each view remembers your open groups until you reload SillyTavern. Collapsing a group keeps any text you are editing.

**Recorded state** groups a variable's snapshots, reads, writes and captures in a single row. Expand it to inspect the details for that generation. **Preset options** appears when the trace includes options. The filter opens groups with matches, shows the match count and restores your layout when cleared.

With a MORS preset, State 0.1 supports capture rules on user messages as well as replies. **Shared state** in a recorded trace shows values owned by linked Lore 0.2 books, including entry effects. Recording preferences apply to those values too.

**Current variables** and the State panel list all declared turn variables with their starting values. They reset for every generation. To inspect how they changed during a particular turn, open **Recorded state → This turn**. Only variables accessed or written during that generation appear there.

</details>

<details>
<summary>State · Editing, swipes and reprocessing replies</summary>

1. Click the **View MORS Trace** icon in the message actions. On a continued reply, choose the generation you want to inspect.
2. Open **State → Edit variables**. The editor loads current values from the preset used for that trace. If you have switched presets, select the original preset first.
3. Open **This chat** or **Global**, expand a variable, change its value and click **Save value**. Use **Restore default** to reset that variable. Save each change before switching fields or tabs.
4. Click **Done editing** to hide the editor. The next generation uses your saved changes.

**Current variables** shows live data even if Trace recording hides text. Opening the State tab alone keeps that data hidden. **Recorded state** shows the historical snapshot, staged changes, captures and writes for the selected generation. Editing from an older report updates the current state and leaves the original Trace and its JSON download intact.

| Scope | Where the change applies |
| --- | --- |
| `chat.*` | The current chat and imported preset. The edit attaches to the last message, including when you open Trace on an earlier message. **Changes apply to** chooses **This message, every swipe** (the default) or **This swipe only**. A change for every swipe carries over to new swipes of that message, and a change for one swipe wins on that swipe. The editor displays the target message number. |
| `global.*` | All chats using this copy of the preset in your profile. The preset can read these values. Only you can change them. |
| `turn.*` | Temporary values created during prompt assembly. These and stable `pick` results are read-only in the viewer. |

Text fields accept multiline text. For lists and maps use JSON, such as `["tea", "honey"]`. Check **JSON** to enter a literal `null` or change the value type of an `any` field. The editor validates each value against the preset declaration. If the chat, source message, swipe or preset changes while editing, reopen the report.

You can also use **Extensions → MORS → State · Preset memory**, including in a new chat. State S2 replays the selected swipes in order and applies manual edits after the message's captures. Deleting a message removes its edits. Branches inherit changes up to the fork. In an empty chat, manual edits set the starting state.

Editing reply text normally preserves its earlier captures. A capture whose tags stay in the text (`strip: false`) is the exception. An edit reads it again and replaces only its result, so changing such a tag changes the state. To replace the other captures, put the desired tags in the reply, then select that reply in the panel's State section and click **Reprocess reply**. Reprocessing without tags removes the previous captures for that reply. A failed capture keeps the previous result.

</details>

<details>
<summary>Trace · Tabs, swipes and JSON downloads</summary>

Use the filter to narrow the current section. On a continued reply, select the generation you want to inspect.

- **Prompt** shows the MORS message sequence, roles, sources and trimmed history before SillyTavern's final request formatting. Counts on individual rows are estimates.
- **Blocks** and **Lore** show what ran, what was skipped and why. **State** shows changes during assembly and after the reply.
- **Reply** shows input to captures and the stored and displayed results. **Events** and **Diagnostics** show available activity and warnings.
- **JSON** and **Download Trace** give you the engine's Trace 0.3 document for one generation as `.trace.mors.json`. Local annotations about later edits stay with the chat.

User messages have processing events. With a native preset and MORS lorebooks you get a lore activation report. Older messages can show only data that was saved at the time. Switching swipes selects the corresponding report.

</details>

<details>
<summary>Styled replies, reasoning and preset regexes</summary>

The [Ember Card](examples/display.preset.mors.json) example styles both replies and visible reasoning with a single display transform. If your provider returns visible reasoning, look for a separate card in the reasoning panel. The sample needs no external resources.

**Why does RedBird show Regex 0?** A converted preset can carry its rules in MORS `transforms`. The engine runs these rules directly, so they do not appear in SillyTavern's native regex list. Enabling a second copy in SillyTavern can apply the same rule twice.

MORS filters display markup before passing it to SillyTavern. It supports inline styles, style blocks, details, tables and inline SVG. SillyTavern applies its own Markdown and HTML policies. **Forbid external media** can block external CSS resources. SillyTavern scopes stylesheet selectors to message bodies (`.mes_text`), which share that scope. Give classes distinctive names and use inline styling for reasoning.

The renderer applies to new or refreshed display results. Older messages can still show cached markup after an update. Updating preserves saved messages and traces. Like the reply display, formatted reasoning can be cached in the message and its swipe even when Trace text is off. Check exported chats before sharing. MORS uses the stored text for history.

</details>

<details>
<summary>Generation and context limits</summary>

Replies, continuations, regenerations and swipes use MORS. Quiet requests, impersonation and SillyTavern's internal token checks retain their usual handling. Text Completion uses the active Instruct template or speaker names. Prefill support depends on the model.

If a prompt exceeds the budget, check **Preview**. A context of 32,000 with 4,096 reserved for the reply leaves 27,904 tokens before other overhead. Chat Completion uses the SillyTavern server's counter when available. Otherwise the engine estimates about one token per four characters. Provider counts may differ.

MORS trims history and examples according to the preset without deleting messages. If the prompt still does not fit, lower the reply reserve or disable optional blocks. Check card size and active lore as well. If you see a warning about `<% … %>`, those templates are sent as literal text. When converting a preset with multiple editions, use the SillyTavern source.

</details>

### Export and storage

| Document | SillyTavern | RedBird | Download |
| --- | --- | --- | --- |
| Preset | Presets → Export preset | Preset → … → Export preset | `.preset.mors.json` |
| Lorebook | World Info → Export | Lorebook → … → Export | `.lore.mors.json` |

<details>
<summary>What a MORS file includes and where SillyTavern stores your data</summary>

Use the full preset export to keep block edits, options, enabled flags, prompt order and supported sampling or context settings. Current option values become defaults in the file. Check text options before sharing. The preset carries declarations, defaults and rules. Chat history, live variables, picks, credentials and connection settings stay out of this export. Lorebooks keep edits and Manual mode. Chat bindings and manual activation checkboxes stay local. The engine validates the document before download.

Import accepts UTF-8 JSON with a supported `format` and `version`. Your server stores library copies in `user/files/mors-*.json` and an index in profile settings. Chat metadata holds selections and options. Message data can include captures, manual edits, activations and text before tag removal, even when Trace text is hidden.

Deleting a library file affects all chats that use it. Clearing extension data removes the library and profile settings. Import only trusted files. Presets control the text sent to your selected model. The extension does not execute imported JSON as JavaScript or call an external generation service directly.

</details>

### Trace and privacy

Open the **Lore** tab to see which entries reached their activation limit or failed a State condition alongside the entries delivered on the same turn. The viewer can still read reports saved by earlier versions.

**Chat exports include recorded traces.** Recording is on by default in **Extensions → MORS → Trace · Message reports**. Text and book keys are hidden by default. Identifiers, lengths, numeric values and fingerprints can still appear. Enable text or book keys independently for future messages in all chats. Text may include private history, cards, variables and reasoning supplied to the extension. Review the chat before sharing it. Disabling Trace preserves earlier records and State continues to work.

<details>
<summary>Storage limits and compression</summary>

The extension stores reports in `extra.mors_st.traces` and the matching swipe. Large records use gzip when available. Each record is limited to 32 MiB before compression. If a trace cannot be recorded, the reply and normal MORS state are still saved.

</details>

## Development

Version 0.13.0 bundles [mors-js](https://github.com/MORS-RP/mors-js) 0.3.0 and Logic 0.3.0. It supports [MORS main of 2027-01-02](https://github.com/MORS-RP/mors/tree/91201a0b1ace506826d6b68a25ca4b99ead6d403) with Preset 0.1 revision 19, Lore 0.1 revision 10 and 0.2, State 0.1 (S2) and Trace 0.3. See the [MORS documentation](https://docs.mors-rp.org) or [check a file](https://docs.mors-rp.org/check/).

<details>
<summary>Run the tests, rebuild the engine or package the extension</summary>

The release includes the runtime and examples. The source project also includes tests and packaging scripts. Use Node.js 24 to run the tests. The bundled engine is ready to use. To rebuild it, use a built checkout of [mors-js at the pinned revision](https://github.com/MORS-RP/mors-js/tree/cfe5da967ccc013ba056032be9539423f5820a02) for the vendor step.

```sh
npm run vendor -- ../mors-js
npm test
npm run test:browser -- /path/to/SillyTavern
MORS_TEST_EDIT=1 npm run test:browser -- /path/to/SillyTavern
MORS_TEST_DISPLAY=1 npm run test:browser -- /path/to/SillyTavern
npm run pack:extension
```

Browser tests use Playwright from the sibling mors-js checkout, Chromium, Git, tar and a SillyTavern Git checkout with dependencies installed. Set `MORS_JS` and `CHROMIUM_PATH` if needed. Tests use a temporary profile, a loopback server and simulated generation responses. Set `MORS_TEST_REDBIRD=1` to include a local RedBird Toolbox installation. Override its location with `MORS_REDBIRD_DIR`. You can also set `MORS_TEST_LOCALE` and `MORS_TEST_PRESET`. Packaging uses `zip` and writes the archive to `release`.

</details>

## License

The extension uses the [Apache 2.0 license](LICENSE). See the [engine](vendor/engine/LICENSE) and [Logic](vendor/logic/LICENSE) licenses for bundled components. The four JSON examples are dedicated to the public domain under CC0.
