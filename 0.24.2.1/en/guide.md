# Veil · 0.24.2.1

[User guide](https://suteki.github.io/veil/0.24.2.1/en/) · [Download for Mac](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### Getting started

- [Overview](#overview)
- [Start with a privacy check](#install)
- [Sharing code for review](#cases)
- [Limits and recovery](#limits)

### Example project

- [Moonpost · Git](#moonpost-git)
- [Try one reversible edit](#moonpost)
- [Compare three proposals](#compare)

### How-to guides

- [Demo · Masking and restoration](#v-demo)
- [Privacy Check · Reasons for skipping](#v-audit)
- [Branch and files · Dependencies](#v-scope)
- [Masking policy · Number handling](#v-numbers)
- [New aliases · Token estimate](#v-rotation)
- [Before sharing · Privacy Report](#v-export)
- [Per Agent · Compare agents](#v-recipients)
- [Copy for another agent · ZIP](#v-zip)
- [Prompt · Codex CLI](#v-codex)
- [Protect this session with Guard](#v-guard)
- [Guest macOS · Guard](#v-guest)
- [Return edits · Return rules](#v-return)
- [Show whitespace](#review-changes)
- [Review Project Plan · Undo](#v-apply)
- [Resume a session · Encrypted vault](#v-recovery)
- [Manage data · Veil vault](#v-vault)
- [Health Check · Reports](#v-diagnostics)
- [App integrity · Veil Updates](#v-updates)
- [Protect the session with Guard](#connected)
- [Continue after a break](#recovery)

### Reference

- [Shortcuts and preferences](#shortcuts)
- [Accessibility](#accessibility)
- [Terminal and MCP](#terminal)
- [CLI reference](#cli-reference)
- [MCP tools](#mcp-tools)
- [Offline mode](#offline)
- [Control a running task](#cancel)
- [Release notes](#release)

<a id="overview"></a>

## Overview

**Veil** is a macOS app that helps you mask internal names and share only the code an AI agent needs.

Select Swift or TypeScript files from a single Git commit. Veil creates a separate copy on your Mac and replaces file, function and variable names with aliases. When the agent returns its edits, Veil restores the original names for review. You decide what goes into the repository.

Veil works on its own. [AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/en/) adds session monitoring, snapshots and rollback.

[GateCheck](https://github.com/Suteki/gatecheck) checks macOS security settings, DNS and Git repositories without changing them.

![Selecting one file, masking it, reviewing the multiplier and preparing a handoff](../media/veil-flow-en.gif)

*Moonpost is a fictional delivery service. These are real Veil screens. The example uses local file edits and a simulated Guard receiver. You can repeat it without sending code to any model.*

**No automated check guarantees 100% privacy.** Inspect every outgoing file and the task yourself. A local agent with access to the original folder may still read it.

<a id="install"></a>

## Start with a privacy check

[Download for Mac · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

Install the current version manually once if your older Veil cannot update. Save the dictionaries first, quit Veil and replace it in Applications. Reopen it and verify the version.

Opening the app again returns to the active window under the same macOS account. CLI and MCP can still run in parallel.

Open the signed, notarized DMG on a Mac with Apple silicon and macOS 14 or later. Drag **Veil** into Applications and open it. The [home screen](../media/veil-home-en.png) offers a separate **Privacy Check** before you create a copy. To change the language, open the globe menu in the toolbar.

![Veil](../media/veil-home-en.png)

- Choose a folder to include current files, hidden items and local edits. Choose a local Git branch to inspect its committed files. The branch option leaves uncommitted edits out.
- Add private terms such as the product name. Open a finding to review it locally. Inspect skipped files and limits even if the scan found nothing.
- Export selected sections or the summary as a PDF or TXT report. Read the report before sharing it. A completed check does not certify the project as safe.

![Privacy Check](../media/veil-scan-en.png) ![Privacy Check · Reasons for skipping](../media/veil-audit-en.png)

<a id="cases"></a>

## Sharing code for review

**Did my last edit expose a client name?** Run a [privacy check](../media/veil-audit-en.png) on the folder with the client name as a search term. Repeat on the branch. A match only in the folder may be an uncommitted change. Check skipped files in both scans.

![Privacy Check · Reasons for skipping](../media/veil-audit-en.png)

**A discount formula is confidential.** Read the [masked copy](../media/veil-compare-en.png). If `0.17` still reveals a negotiated rate, exclude the file containing it. Give the agent a separate test with fictional rates and review the task text too.

![Review and create… → Compare → Reveal original](../media/veil-compare-en.png)

**I need two independent reviews.** Create separate copies for [Codex and Claude Code](../media/veil-agents-en.png) from one commit. Keep each dictionary with its copy. Restore the names and run the same tests on both proposals before choosing one.

![Per Agent · Compare agents](../media/veil-agents-en.png)

**A teammate fixed the file while the agent was working.** [Review the edits](../media/veil-review-en.png) and save the proposal separately. Compare it with the latest file and bring over just the missing change. The teammate’s fix stays in place.

![Return edits](../media/veil-review-en.png)

<a id="limits"></a>

## Limits and recovery

- This workflow targets selected Swift and TypeScript files from one commit. Git history, unrelated files and media stay out of the masked copy. Never send the dictionary, original comparison, local paths or unreviewed instructions with the copy.
- Names can change while structure, numbers, dependencies and behavior remain identifiable. Masked code may not compile. Review restored code and test it locally.
- A masked folder cannot isolate a process from the rest of the Mac. Use a separate guest with access only to the reviewed copy when isolation matters.
- A lost dictionary can make it impossible to recover the original names.

![Masking policy](../media/veil-policy-en.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[Download the seven sample files](../examples/moonpost.zip)

A lunar delivery team wants to raise its landing fuel reserve from 5% to 8%. The archive contains fictional Swift and TypeScript files, configuration and contact details. All addresses use reserved domains. It contains no credentials or Git history.

### Create a local branch

Extract the ZIP into a fresh directory outside any existing repository. In Terminal, open the extracted `Moonpost` folder and run these commands there. Git must be installed. The placeholder identity applies to this commit only.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![Branch and files](../media/veil-scope-en.png)

<a id="moonpost"></a>

## Try one reversible edit

The task is to raise the fuel reserve for a Moonpost flight from 5% to 8%. The agent only needs `Reserve.swift`. Contact details and dispatch addresses can stay out of the copy.

[Download the seven sample files](../examples/moonpost.zip) and follow [the local Git setup](#moonpost-git). Use a fresh directory outside existing repositories.

1. Scan `flight/reserve` with `Moonpost` as a custom term. Four of seven files should be flagged.

   ![1 · Privacy Check · Reasons for skipping](../media/veil-audit-en.png)

2. Open that branch for masking. [Select only `Reserve.swift`](../media/veil-scope-en.png), choose **Per Agent → Antigravity** and enable **Ultra**. No agent is launched by this choice.

   ![2 · Branch and files](../media/veil-scope-en.png)

3. [Compare both versions](../media/veil-compare-en.png) in Veil. The names `landingReserve`, `usableFuel` and `safetyMargin` should be absent from the [masked copy](../media/veil-ultra-en.png). The multiplier should still be visible.

   ![3 · Review and create… → Compare → Reveal original](../media/veil-compare-en.png)

4. Export to a new folder outside the repository. In the exported Swift file, change only `0.05` to `0.08` with a text editor.

   ![4 · Ultra · New aliases · Token estimate](../media/veil-ultra-en.png)

5. Choose **Check edits**. Read the diff with original names, select `Reserve.swift` and choose **Save Separately…**. Compare the saved proposal with the original. The repository should still say `0.05`.

   ![5 · Return edits](../media/veil-review-en.png)

<a id="compare"></a>

## Compare three proposals

Use **Per Session** for a fresh set of aliases each time. Choose **Per Agent** to give each recipient a separate copy and dictionary. Keep each proposal with its own dictionary. Save encrypted copies of the dictionaries before closing a session or transferring work.

![Per Agent · Compare agents](../media/veil-agents-en.png)

The sample assigns 7% to Codex, 9% to Claude Code and 8% to Antigravity. These are test inputs. Compare the proposals against the same starting commit. Pick the 8% change and run the project’s tests before committing.

![Return edits](../media/veil-review-en.png)

### Does Ultra use fewer tokens?

Open [the token comparison](../media/veil-tokens-en.png). Compare Ultra with standard masking **and** the original. Shorter aliases can reduce the cost of masking, yet a small file can still take more tokens than its original. Counts vary by tokenizer and aliases. They do not measure provider charges or answer quality.

![New aliases · Token estimate](../media/veil-tokens-en.png)

<a id="v-demo"></a>

## Demo · Masking and restoration

Try a complete round trip without a model. Use the built-in demo for this exercise. The downloadable Moonpost project has a different task.

1. **Demo → Preview copy** · `Reserve.swift`

   ![1 · Veil](../media/veil-home-en.png) ![1 · Branch and files](../media/veil-scope-en.png)

2. **Review and create… → Compare → Create copy** · Confirm the preview, create the folder and replace only `+` with `-` in the exported Swift file.

   ![2 · Review and create… → Compare → Reveal original](../media/veil-compare-en.png)

3. **Check edits → Save Separately…** Choose a writable folder outside the source and the agent copy.

   ![3 · Return edits](../media/veil-review-en.png)

4. **Open result** · Compare both files. Only the operator should change in the saved proposal. The sample repository still contains `+`.

   ![4 · Open result](../media/veil-saved-en.png)

<a id="v-audit"></a>

## Privacy Check · Reasons for skipping

Run two checks with the same terms. A match only in the folder may come from an ignored file or an uncommitted edit.

1. **Tools → Privacy Check → Folder** · Includes hidden files, local edits and files ignored by Git. Skips .git metadata.

   ![1 · Veil](../media/veil-home-en.png)

2. **Git branch** · Checks the tip of one local branch without switching branches. Excludes history and local edits.

3. **Additional names to find** · Brands, customers or internal names separated by commas. `Moonpost, Skylark`. Use up to 128 names including policy terms, with up to 256 bytes per name.

   ![2–3 · Privacy Check](../media/veil-scan-en.png)

4. **Check → Review first** · Review potential secrets and matches for custom terms first.

5. **Skipped** · Review skipped items separately. Checks file names and UTF-8 text up to 1 MiB per file for keys, passwords, addresses, local paths, metadata and hidden characters. Up to 100,000 items and 256 MiB of content.

   ![4–5 · Privacy Check · Reasons for skipping](../media/veil-audit-en.png)

**Report · PDF / TXT** · List filters do not limit the report. Reports use codes and line numbers without paths or file contents. Veil keeps results in memory only.

![Report · PDF / TXT](../media/veil-audit-report-en.png)

**Clear Result** · This clears the results and check settings. Files and saved reports will stay on disk.

This check is not a 100% guarantee. Review the files manually before sharing.

<a id="v-scope"></a>

## Branch and files · Dependencies

Drop a Git folder or press ⌘O. Select a branch and files from a single commit. The copy excludes local edits.

1. **Search paths** · `Reserve.swift`. Check the commit ID. Searching for a file does not clear previous selections.

2. **Selected only** · Select up to 40 files totaling 1 MiB. For complex code, reduce the selection.

   ![1–2 · Search paths](../media/veil-scope-en.png)

3. **Tools → Dependencies → Starting file → Find dependencies** · Select candidate files first. Pick the starting file and inspect the suggested subset. Resolve missing imports yourself.

4. **Replace selection and review** · Veil reads only selected files from the commit. Dependency suggestions are approximate. Review them and run tests.

   ![3–4 · Branch and files · Dependencies](../media/veil-context-en.png)

**No files match these filters** · **Show All Files** · If one file cannot be selected, check its extension and size. Empty files and files over 256 KiB are excluded. Deselect other files to make room. Both the file count and the total size are limited.

**Reload branches and clear selection** · The branch changed. Refresh the list and select the branch again.

<a id="v-numbers"></a>

## Masking policy · Number handling

Set the policy before previewing. If the task involves a confidential rate such as `0.17`, decide whether the agent needs the real number.

1. **Tools → Masking policy** · Standard keeps simple numbers. Strict keeps short numbers. Maximum replaces all numbers. Recheck arithmetic after restoring.

   ![1 · Tools → Masking policy](../media/veil-policy-en.png)

2. **Custom → Number handling** · Lower the file limit for a narrow task. Keep compiler checks enabled when available.

   ![2 · Custom → Number handling](../media/veil-numbers-en.png)

3. **Restricted terms, one per line** · `Moonpost` ↵ `Skylark`.

4. **Apply policy** · The administrator can set stricter limits. These settings last until the window closes.

   ![3–4 · Restricted terms, one per line](../media/veil-terms-en.png)

**Preview copy → Privacy Report → Compare** · Code structure and dependencies may identify the project. This report covers files only. Review the prompt separately.

![Review and create… → Compare → Reveal original](../media/veil-compare-en.png)

<a id="v-rotation"></a>

## New aliases · Token estimate

Before creating the folder, try a second set of names and measure what changes.

1. **Tools → Masking policy → Advanced privacy → Per Session** · Each session gets a fresh dictionary. Transferring to Veil or Guard keeps it.

   ![1 · Tools → Masking policy → Advanced privacy → Per Session](../media/veil-policy-en.png)

2. **Ultra · short aliases** · The most common names get the shortest aliases. Your file selection, indentation and privacy rules stay the same. Short names are more likely to recur across independent sessions. Veil checks for overlaps between agents’ copies in the open session.

   ![2 · Ultra · short aliases](../media/veil-scope-en.png)

3. **Preview copy → New aliases → Compare copies** · Similar code structure can reveal the project even after every name changes.

   ![3 · Preview copy → New aliases → Compare copies](../media/veil-ultra-en.png)

4. **Privacy Report → Summary** · Compare the original, standard and current counts. A smaller copy may still exceed the original. File contents only. Prompts, replies, cache and repeated reads are excluded. Models can count tokens differently.

   ![4 · New aliases · Token estimate](../media/veil-tokens-en.png)

<a id="v-export"></a>

## Before sharing · Privacy Report

Inspect each file locally. A brand may be obvious from an import even if every function name changed.

1. **Round-trip verified** · This confirms that Veil can recover the original before editing. It does not assess what a reviewer could infer.

   ![1 · Ultra · New aliases · Token estimate](../media/veil-ultra-en.png)

2. **Review and create… → Compare → Reveal original** · Code structure and dependencies may identify the project. Review the copy and prompt separately. This report covers the files prepared for export.

   ![2 · Review and create… → Compare → Reveal original](../media/veil-compare-en.png)

3. **Create copy** · Inspect each file, tick the confirmation box and choose an empty destination outside the repository. A local agent may still read the original. For isolation, open only the copy in a macOS guest.

   ![3 · Create copy](../media/veil-confirmation-en.png)

4. **Tools → Save dictionary** · You need a dictionary or a return code to recover original names. Keep the codes separate from workspace folders.

   ![4 · Resume a session · Encrypted vault](../media/veil-library-en.png)

**Open copy** · Share only the generated folder. Keep filenames and aliases. Inspect edits and save the dictionary before closing.

This check is not a 100% guarantee. Review the files manually before sharing.

<a id="v-recipients"></a>

## Per Agent · Compare agents

Give two reviewers the same starting point without sharing a dictionary. Select the recipient and create each folder separately.

1. **Tools → Masking policy → Advanced privacy → Per Agent** · Each agent has its own aliases and folder. Switch back to pick up that agent’s edits.

   ![1 · Tools → Masking policy → Advanced privacy → Per Agent](../media/veil-policy-en.png)

2. **Codex → Claude Code → Codex** · The new copy uses the same commit with its own names and recovery code. Edits from the first agent stay in your current session.

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-en.png)

3. **Check edits** · Repeat for each recipient after saving edits in their own copy.

   ![3 · Check edits](../media/veil-review-en.png)

4. **Tools → Compare agents** · Last review of each copy. Check again after edits.

   ![4 · Per Agent · Compare agents](../media/veil-agents-en.png)

**End session** · All agent dictionaries will close. Save the recovery code or dictionary for each copy. The folders will remain on disk.

<a id="v-zip"></a>

## Copy for another agent · ZIP

For an external review, start from an existing workspace. Never put a recovery code in the outgoing archive.

1. **Tools → Copy for another agent… → Agent** · Another agent gets a separate copy.

   ![1 · Tools → Copy for another agent… → Agent](../media/veil-zip-en.png)

2. **Format → ZIP without source metadata** · The ZIP contains only the previewed files. Original timestamps and hidden Finder data are excluded. The archive is unencrypted.

3. **I reviewed the new copy → Create copy** · An external run does not inherit Guard protection. Resume the session in Veil to enable it.

   ![2–3 · Format → ZIP without source metadata](../media/veil-format-en.png)

4. **Private recovery code** · Store this code separately. Share only the copy with the agent. To review edits, select the same branch, files and policy, then choose Resume. Extract the ZIP first.

   ![4 · Private recovery code](../media/veil-receipt-en.png)

**Resume… → Choose copy → Check edits** · Check the return code, branch, commit, policy and selected files.

<a id="v-codex"></a>

## Prompt · Codex CLI

For a direct request, use a Codex workspace with Codex CLI installed. Check the policy before creating the copy.

1. **Tools → Masking policy → Allow approved Codex requests and guest networking → Apply policy** · Codex CLI runs on this Mac and sends the task and workspace context to the provider. Command access to the original is checked before launch. This is not a virtual machine.

   ![1 · Tools → Masking policy → Allow approved Codex requests and guest networking → Apply policy](../media/veil-terms-en.png)

2. **Prompt → Task or compiler message → Preview exact request** · Replace customer names with roles. Remove paths from compiler messages and verify the outgoing text line by line.

   ![2 · Prompt → Task or compiler message → Preview exact request](../media/veil-draft-en.png)

3. **I reviewed the request and copy → Send to Codex** · Approve only if both the copy and the message can leave this Mac.

   ![3 · I reviewed the request and copy → Send to Codex](../media/veil-consent-en.png)

**Rewrite on Mac · Suggest names** · Local suggestions require the Apple on-device model. Manual pasting and direct chats are outside Veil.

**Network requests are disabled by this session policy.** Save the dictionary and review the policy before preparing a new session. Do not bypass an administrator restriction.

**Stop request** · Request stopped. Inspect any changes already written.

<a id="v-guard"></a>

## Protect this session with Guard

Start Guard on the same Mac and create the folder in Veil. A link alone does not prove the project has a snapshot.

1. **Check connection → Protect this session with Guard** · Pulse receives counters. Guard takes a snapshot before writing to the project.

2. **Session statistics** · Match the session ID in Pulse. Verify the path and available space before approving a write.

   ![1–2 · Check connection → Protect this session with Guard](../media/veil-guard-en.png)

3. **Transfer to Guard** · Only the active copy will transfer. Dictionaries for other agents will close. Save them or their recovery codes first.

4. **Transfer session** · The dictionary, workspace paths and return rules go to the other app on this Mac. The copy stays in place. This window releases the session after confirmation. Review the edits again before applying them.

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-en.png)

**Guard session protection unconfirmed** · Protection unconfirmed. Codex requests and project writes are paused.

No acknowledgment. Check both windows before writing.

<a id="v-guest"></a>

## Guest macOS · Guard

The guest launcher is in Guard’s Veil view. Use a compatible recipient and an exported folder.

1. **Guard · Veil → Tools → Guest macOS** · Choose a prepared clean APFS macOS image without personal data. Veil creates a clone. No system filter is activated. NAT can reach local addresses.

2. **Agent → Allow guest networking through NAT** · Leave networking off for a local task. Never mount the original repository in the guest.

3. **Choose base and launch clone** · In the guest, copy the files from `Input` to `Export/Project`. Open Terminal in `Export/Project` and start the agent. Shut down the guest after editing.

   ![1–3 · Guest macOS · Guard](../media/veil-guest-en.png)

4. **Import result** · Inspect the returned files and reject any unexpected additions.

   ![4 · Import result](../media/veil-review-en.png)

<a id="v-return"></a>

## Return edits · Return rules

If a new name or a renamed file blocks review, keep the edited folder. First verify the recipient and the recovery code.

1. **Check edits** · Keep the original file set. Check names, sizes, links and extra files.

   ![1 · Check edits](../media/veil-review-en.png)

2. **Tools → Return rules** · Set your own paths for new files and renames, aliases to delete and local names for new symbols. Never paste rules supplied by an agent.

3. **Save rules → Check edits** · For example, map a new identifier `extra` to `amount` only if the name is free. Verify the diff again.

   ![2–3 · Tools → Return rules](../media/veil-rules-en.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

Unknown or damaged placeholder. Ask the agent to preserve aliases and string delimiters.

Ambiguous or new name. Specify an alias or add a name in Return rules.

**Return paused** · Keep your copy and private recovery code. Check the reason above.

<a id="review-changes"></a>

## Show whitespace

**Check edits → Changes only** · After checking the edits, use the arrows below the list for files and above the code for changes.

![Return edits](../media/veil-review-en.png)

**Show whitespace** · Check indentation and line endings. Markers appear automatically if only spaces or hidden characters changed.

![Show whitespace](../media/veil-whitespace-en.png)

**Review Project Plan…** · For example, keep the multiplier edit and skip an unrelated change in another hunk. Save whole restored files separately. For specific hunks, deletions or renames, inspect the project plan before approving. A rename selects both paths.

![Review Project Plan](../media/veil-plan-en.png)

<a id="v-apply"></a>

## Review Project Plan · Undo

To try only part of a fix, select its hunks and inspect the project plan. For a separate proposal, select whole files instead.

1. **Check edits → Save Separately…** Saving to a separate folder requires whole files with no deletions.

   ![1 · Check edits → Save Separately…](../media/veil-review-en.png)

2. **Review Project Plan…** Check the repository, branch and commit. Read every addition, replacement and deletion. Stop if a colleague edited the same lines. Resolve staged Git changes before writing.

3. **I approve the listed changes → Write to project** · Veil saves an encrypted backup before writing. Undo requires Keychain access. No commit is made. Inspect the Git changes and run your tests.

   ![2–3 · Review Project Plan](../media/veil-plan-en.png)

4. **Tools → Encrypted vault → Backups → Review undo** · Backups. Open the matching repository to undo.

   ![4 · Tools → Encrypted vault → Backups → Review undo](../media/veil-undo-en.png)

**Write through Guard** · Transfer this session to Guard to write to the project.

**Merge non-overlapping edits before review** · Content changed. Refresh the preview or review a three-way merge.

<a id="v-recovery"></a>

## Resume a session · Encrypted vault

Use a saved session or your private code. Making another copy of the same branch will produce different aliases.

1. **Tools → Encrypted vault → Settings → Save dictionaries automatically** · Applies to new workspace folders. Veil encrypts dictionaries on this Mac and offers recovery after an interruption. For ZIP exports, save the return code separately.

   ![1 · Tools → Encrypted vault → Settings → Save dictionaries automatically](../media/veil-retention-en.png)

2. **Sessions → Open** · Open the vault and choose a saved copy. No agent will start automatically.

3. **Choose new paths…** If paths changed, choose the repository and copy folder again in the vault.

   ![2–3 · Sessions → Open](../media/veil-library-en.png)

4. **Resume… → Choose copy** · Select the same files and commit. Enter the private code and choose the folder containing edits.

   ![4 · Resume… → Choose copy](../media/veil-scope-en.png)

**Session rejected. Check the branch, copy and policy.** Check the return code, branch, commit, policy and selected files.

**Delete record** · The workspace, return codes and backups remain available.

<a id="v-vault"></a>

## Manage data · Veil vault

Saved dictionaries, backups and the local journal. Standalone Veil and Guard use separate vaults.

1. **Tools → Manage data… → Export…** The archive includes unexpired records. Move original projects, agent folders and edits separately. Expiration dates stay the same. Show or copy the key, then save it somewhere safe.

   ![1 · Manage data · Veil vault](../media/veil-vault-en.png)

2. **I saved the key → Choose folder and export…** Each archive gets a new key. You need it to open the archive. Save the key separately from the archive.

   ![2 · I saved the key → Choose folder and export…](../media/veil-export-en.png)

3. **Import… → Choose archive… → Archive key → Verify archive** · Verify the key and inspect the proposed additions before importing. Keep the original vault until you have checked the export.

4. **Import** · Only open your own archives. Import leaves projects untouched and skips identical records.

   ![3–4 · Import… → Choose archive… → Archive key → Verify archive](../media/veil-import-en.png)

**Clear all…** This deletes all dictionaries, backups and events in this Veil vault. You will lose the ability to resume these sessions or undo writes from these backups. Shared folders and separate ZIP files stay in place. Enter the word shown only if you intend to erase the entire vault.

![Clear all…](../media/veil-clear-en.png)

**Wrong key, damaged file or incompatible archive format.** Check access to the key and archive. Back up before recovery.

<a id="v-diagnostics"></a>

## Health Check · Reports

Run a health check before a long task. For example, if estimates are missing, inspect the token counter before changing the masking policy.

1. **Health Check** · This vault check reads up to one record. Export the archive to verify all records.

   ![1 · Health Check](../media/veil-components-en.png)

2. **Diagnostics JSON…** Only check results and counts. No paths, file contents or keys.

   ![2 · Diagnostics JSON…](../media/veil-details-en.png)

3. **Report → Report contents** · Use the report button after preparing a copy. Select only the figures you want to share. For a short note, choose TXT.

4. **Format · PDF / TXT** · Paths, code and keys are excluded. The exported file is unencrypted.

   ![3–4 · Health Check · Reports](../media/veil-report-en.png)

**Veil → Send Feedback…** Describe the issue without commands, code or markup. Your feedback goes to the developer. No files or logs are attached.

![Veil → Send Feedback…](../media/veil-feedback-en.png)

<a id="v-updates"></a>

## App integrity · Veil Updates

Install the current version manually once if your older Veil cannot update. Save the dictionaries first, quit Veil and replace it in Applications. Reopen it and verify the version.

Save your dictionaries and close the project before updating. Use the checks for your installed version.

1. **Veil → Security & Privacy → Verify locally** · Reports are available only when published for this version. A valid signature does not certify privacy.

2. **Compare with GitHub** · GitHub receives a request for the version tag. Checksums are compared on this Mac.

   ![1–2 · App integrity](../media/veil-privacy-en.png)

3. **Check for Updates…** Veil only restarts when no project is open. Update checks do not send files or dictionaries to GitHub.

   ![3 · Veil → Check for Updates…](../media/veil-updates-en.png)

Checksums differ. Stop sharing projects and reinstall the signed build.

**Offline mode** · Network checks and feedback delivery are paused. You can still verify the signature locally. Only this app goes offline. Agents, browsers, system services and other apps can still connect.

<a id="connected"></a>

## Protect the session with Guard

1. Open compatible versions of both apps under the same macOS user. Prepare the masked copy outside the source repository.

   ![1 · Ultra · New aliases · Token estimate](../media/veil-ultra-en.png)

2. Choose **Protect this session with Guard**. Wait for confirmation and match the session ID in Agent Pulse. Check the actual snapshot status before relying on recovery.

   ![2 · Protect this session with Guard](../media/veil-guard-en.png)

3. For a [handoff](../media/veil-guard-en.png), save other active dictionaries first. Choose **Transfer to Guard**. The receiving app reuses the copy and the aliases. Review your selection again. Permission to write does not transfer.

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-en.png)

4. Review the proposed changes in Guard. Check the paths and backup before approving a write, or save separately. If space is low or the original has changed, stop and reassess.

   ![4 · Review Project Plan](../media/veil-plan-en.png)

<a id="recovery"></a>

## Continue after a break

Use **Health Check** to check Git, local policies, the tokenizer and recovery before a long task. In **Tools → Masking policy → Advanced privacy**, choose how names are assigned. A new preparation generates fresh aliases. Reopen an existing session to keep its dictionary.

![Health Check](../media/veil-components-en.png) ![Resume a session · Encrypted vault](../media/veil-library-en.png)

In **Tools → Manage data…**, export the vault and keep the key separately. Verify the archive before clearing data. If a session was interrupted, reopen its receipt and check the commit and workspace before importing edits.

![Manage data · Veil vault](../media/veil-vault-en.png)

<a id="shortcuts"></a>

## Shortcuts and preferences

Use these shortcuts in the app. Close any open dialog first. Search works within the current list.

- `⌘O` · Choose repository
- `⌘K` · Find a command
- `⌘F` · Search

![Veil](../media/veil-home-en.png)

### Theme

System · Light · Dark · MIL

![Accessibility](../media/veil-accessibility-en.png)

### Veil → Check for Updates…

Finish running tasks and save your work before installing an update. Reopen the app from Applications and check the version.

![Veil → Check for Updates…](../media/veil-updates-en.png)

### Veil → Send Feedback…

Include the version, steps and expected result. Remove private paths, keys and project text before sending.

![Veil → Send Feedback…](../media/veil-feedback-en.png)

<a id="accessibility"></a>

## Accessibility

**Theme → Accessibility** · Choose a color vision profile or monochrome. Turn on shapes and increase contrast. Each app has its own settings.

![Accessibility](../media/veil-accessibility-en.png)

**Color palette**

- Protanopia · Red

- Deuteranopia · Green

- Tritanopia · Blue

- Monochrome

- Use shapes and patterns

- Increase contrast

<a id="terminal"></a>

## Terminal and MCP

From the extracted Moonpost folder, after creating the demo branch, run these local checks.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

The CLI example uses the built-in rules and flags three files. The fourth match in the screenshot comes from adding the name `Moonpost`.

Use `"$veil" --help` for scope selection, encrypted packages, reviewing proposals, reporting and recovery. The CLI keeps separate session records from the app. A basic MCP configuration does not grant access to arbitrary folders.

In Guard, open **Settings → Health Check → Set up MCP** and configure Guard and Veil separately for the same client. Restart it and check `guard_status` and `veil_status`. For a protected handoff, enable **Protected tasks with approval** on both servers, restart the client and check `guard_preflight` and `veil_connected`.

![Veil · MCP](../media/veil-mcp-en.png)

For Antigravity, Claude Code, Gemini CLI or Kiro, `veil run` creates a one-time handoff. Check the code, recipient, masked task and files before approving. An unanswered prompt expires after 120 seconds. Cancel an unexpected request.

![Prompt → Task or compiler message → Preview exact request](../media/veil-draft-en.png)

<a id="cli-reference"></a>

## CLI reference

Run each example in Terminal. Replace uppercase placeholders with your values. Quote paths with spaces.

Run from the Moonpost repository. Use a local branch and relative file paths. Keep receipts, IDs and diffs private.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| Command | Result |
| --- | --- |
| `--version` · `--help` | Check the installed version and accepted arguments. |
| `scan` | Scan standard input, up to 12,000 UTF-8 bytes. |
| `audit FOLDER [LOCAL_BRANCH]` | Inspect the folder or a branch commit. Check skipped items even after success. |
| `branches REPO` · `files REPO BRANCH` | List commits and branches or file eligibility. |
| `scope REPO BRANCH ROOT FILE...` | Estimate dependencies within the selection. |
| `preview REPO BRANCH FILE...` | Inspect masked content and compare tokens. |
| `privacy REPO BRANCH FILE...` | Review aggregate risks. Check files manually. |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | Save a summary to a new file. |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | Create a workspace or an unencrypted ZIP. Save the receipt separately. |
| `connected` · `run REPO BRANCH [FILE...]` | Check Guard, then submit a task on standard input. Codex runs directly after approval. Other supported clients use a one-time code. |
| `check REPO BRANCH RECEIPT KIND FILE...` | Local checks require approval and can execute project code. |
| `undo REPO BACKUP_ID` | Preview reversal first. Approval writes changes. |
| `sample PARENT WIDTH HEIGHT` | Generate synthetic files. |
| `--consent diagnostics` | Show aggregate diagnostics with consent. |
| `mcp-config` | Print the client configuration. Restart the client after changing it. |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | Local server over standard input and output. Control-D ends a manual test. |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

A successful audit creates a report. Inspect `flagged`, `skipped`, `truncated`, `detailsOmitted`. Compare the folder with the branch to catch local edits.

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

Place options before the command. After export, reuse the same commit, files, settings and private receipt. A changed plan requires a new review. Never automate approval.

| Command | Result |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | Inspect changes or save restored files separately. |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | Read the plan. Only approve the exact reviewed digest. Applying writes to the original. |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | Read the task from standard input. Preview before sending it to Codex. |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | Restore names in a reply from standard input. |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | Save, list, resume or transfer a session for review. Revocation removes recovery access. |

![Branch and files](../media/veil-scope-en.png)

### Options

`veil [OPTIONS] COMMAND [ARGS...]`

| Options | Result |
| --- | --- |
| `policy JSON` · `--policy JSON` | Use the same policy throughout. |
| `--ultra` · `--agent NAME` | Short aliases or a copy per recipient. |
| `--compiler` · `--stub PATH` | Require compiler checks or a fixed dependency stub. |
| `--decisions JSON` | Local file and naming decisions. |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | Select paths or numbered changes starting at zero. Merge only disjoint edits. |
| `--approve DIGEST` | Bind approval to the displayed digest. |
| `--codex PATH` | Trusted local Codex executable. |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![Masking policy](../media/veil-policy-en.png)

### Example · --policy

Keep the JSON file outside the project and supply its path. Machine policy may impose stricter limits.

```json
{
  "version": 1,
  "level": "strict",
  "forbidden": ["Moonpost"],
  "retentionDays": 7,
  "permitModel": false,
  "requireCompiler": false,
  "maxFiles": 40
}
```

<a id="mcp-tools"></a>

## MCP tools

Clients can forward results. Keep secrets out of arguments.

Print the client configuration. Restart the client after changing it.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-en.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| Access | Result |
| --- | --- |
| `veil_status` | Access level and version. |
| `veil_scan {"text":"demo@example.invalid"}` | Scan the supplied text, up to 12,000 UTF-8 bytes. The client already sees this text. |

### veil_privacy

Fixed selection at startup. Restart to change files.

![Privacy Check · Reasons for skipping](../media/veil-audit-en.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | Result |
| --- | --- |
| `veil_privacy` | Review aggregate risks. Check files manually. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Text or base64 PDF. |

### --share-masked

Enable masked reads only after review and with `"permitModel": true`.

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![Review and create… → Compare → Reveal original](../media/veil-compare-en.png)

| MCP | Result |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | List aliases and read by ID. Pass `nextOffset` as `offset` to continue. |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![Protect this session with Guard](../media/veil-guard-en.png)

| MCP | Result |
| --- | --- |
| `veil_connected` | Check the Guard connection. |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | Accept a handoff within three minutes or start with a task without secrets. Confirm locally. |
| `veil_files` · `veil_read {"id":"1"}` | List aliases and read by ID. Pass `nextOffset` as `offset` to continue. |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | Submit the entire masked file in memory. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Text or base64 PDF. |
| `veil_review` · `veil_end` | Send for review without applying or discard pending edits. |

Start with `veil_start` or `veil_accept`. Keep the same server open until review. After 15 idle minutes, confirm access again. A crash loses edits still in memory. If Guard restarts, verify the snapshot and start a new session.

These settings govern this server only. Review the client’s other file and shell permissions separately.

### If a tool is missing

In the existing entry, replace the arguments instead of adding a second server. Restart the client and list the tools. Check the executable path after an update. Remove that entry and restart to disconnect.

<a id="offline"></a>

## Offline mode

Open **Veil → Security & Privacy** to see what stays on your Mac, when the app connects and how to check the installed copy. Turn on **Offline mode** to pause update checks, downloads, remote integrity checks and feedback. You can still verify the local signature. An agent with access to your original project can still read it.

![Offline mode](../media/veil-privacy-en.png)

Enable it separately in each app. It does not isolate other agents, browsers or system services. Turn it off to receive updates again.

<a id="cancel"></a>

## Control a running task

- Reading a repository, scanning for private details and preparing a copy show the current step, a spinner and elapsed time. Cancel or press Esc to leave a pending review. A late result cannot reopen a dismissed panel or overwrite a newer selection.
- The CLI and MCP review windows show the time remaining. Veil declines a masked context request after 120 seconds without approval or if its MCP client disconnects.
- After stopping an agent, wait for its process to exit before reusing the folder. Check Guard’s connection before starting another protected run.

![Control a running task](../media/veil-progress-en.png)

<a id="release"></a>

## Release notes

[Release notes · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[Show whitespace](#review-changes) · After checking the edits, use the arrows below the list for files and above the code for changes.

![Show whitespace](../media/veil-whitespace-en.png)

[Accessibility](#accessibility) · Choose a color vision profile or monochrome. Turn on shapes and increase contrast. Each app has its own settings.

![Accessibility](../media/veil-accessibility-en.png)

### Install


Use the signed DMG on Apple silicon with macOS 14 or later. The app also uses the DMG for automatic updates. The ZIP contains the same app for manual installation. To verify the disk image, download `SHA256SUMS` into the same folder and run this command there.

![Veil → Check for Updates…](../media/veil-updates-en.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

No scan guarantees 100% privacy. Read the masked code and task yourself before sharing.
