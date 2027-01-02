# Veil

[![Release 0.25.1](badges/en/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Tests 187/187](badges/en/total.svg)](#security-and-transparency) [![Tested separately 5/5](badges/en/separate.svg)](#security-and-transparency) [![Security & privacy 8/8](badges/en/checks.svg)](#security-and-transparency) [![macOS Notarized](badges/en/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Reports Signed](badges/en/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[Developer checks and release history](#security-and-transparency)

**English** · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[User guide](https://suteki.github.io/veil/0.25.1/en/)** · [Download for Mac](https://github.com/Suteki/veil/releases) · [Release notes · 0.25.1](NOTES.md)

**Veil** is a macOS app that helps you mask internal names and share only the code an AI agent needs.

Select Swift or TypeScript files from a single Git commit. Veil creates a separate copy on your Mac and replaces file, function and variable names with aliases. When the agent returns its edits, Veil restores the original names for review. You decide what goes into the repository.

Veil works on its own. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) adds session monitoring, snapshots and rollback.

[GateCheck](https://github.com/Suteki/gatecheck) checks macOS security settings, DNS and Git repositories without changing them.

[First run](#start-with-a-privacy-check) · [Everyday tasks](#sharing-code-for-review) · [Try Moonpost](#try-one-reversible-edit) · [Veil + Guard](#protect-the-session-with-guard) · [CLI / MCP](#terminal-and-mcp)

![Selecting one file, masking it, reviewing the multiplier and preparing a handoff](media/veil-flow-en.gif)

*Moonpost is a fictional delivery service. These are real Veil screens. The example uses local file edits and a simulated Guard receiver. You can repeat it without sending code to any model.*

**No automated check guarantees 100% privacy.** Inspect every outgoing file and the task yourself. A local agent with access to the original folder may still read it.

Moonpost uses fictional data, including the session and card identifiers.

## Start with a privacy check

Open the signed, notarized DMG on a Mac with Apple silicon and macOS 14 or later. Drag **Veil** into Applications and open it. The [home screen](media/veil-home-en.png) offers a separate **Privacy Check** before you create a copy. To change the language, open the globe menu in the toolbar.

If an older Veil cannot find this release, save your dictionaries and quit Veil. Download the DMG here, replace Veil in Applications once and reopen it. Use the built-in updater next time.

- Choose a folder to include current files, hidden items and local edits. Choose a local Git branch to inspect its committed files. The branch option leaves uncommitted edits out.
- Add private terms such as the product name. Open a finding to review it locally. Inspect skipped files and limits even if the scan found nothing.
- Export selected sections or the summary as a PDF or TXT report. Read the report before sharing it. A completed check does not certify the project as safe.

**Privacy Check → Project exclusions → Use .gitignore rules**

Rules apply in subfolders, even to tracked files. Clear this option to scan those files too.

![Project exclusions](media/veil-exclusions-en.png)

`veil --no-gitignore audit ./`

![Four files flagged after adding Moonpost to the local search](media/veil-audit-en.png)

## Sharing code for review

**Did my last edit expose a client name?** Run a [privacy check](media/veil-audit-en.png) on the folder with the client name as a search term. Repeat on the branch. A match only in the folder may be an uncommitted change. Check skipped files in both scans.

**A discount formula is confidential.** Read the [masked copy](media/veil-compare-en.png). If `0.17` still reveals a negotiated rate, exclude the file containing it. Give the agent a separate test with fictional rates and review the task text too.

**I need two independent reviews.** Create separate copies for [Codex and Claude Code](media/veil-agents-en.png) from one commit. Keep each dictionary with its copy. Restore the names and run the same tests on both proposals before choosing one.

**A teammate fixed the file while the agent was working.** [Review the edits](media/veil-review-en.png) and save the proposal separately. Compare it with the latest file and bring over just the missing change. The teammate’s fix stays in place.

**The lines look identical. What changed?** In the review, turn on **Show whitespace**. A dot marks a space, ⇥ a tab and ↵ a line break. Check any Unicode codes before accepting the edit. These marks appear only in the preview.

![Before sharing · Privacy Report](media/veil-compare-en.png)

[Masking policy · Number handling](media/veil-policy-en.png)

## Security and transparency

**0.25.1 · 2027-01-02** · All 187 tests passed. The 5 tests skipped in the signed run passed separately. The table below shows the original signed results.

The developer signs a summary of test counts, stress tests, security and privacy checks for this installer. Skipped tests are counted separately.

These developer checks cover the listed builds and scenarios. They cannot rule out data transfers in other workflows or inspect encrypted traffic. No independent certification is implied.

| Release | Build | Tests · passed | Skipped | Security & privacy | Reports |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### Offline mode

Open **Veil → Security & Privacy** to see what stays on your Mac, when the app connects and how to check the installed copy. Turn on **Offline mode** to pause update checks, downloads, remote integrity checks and feedback. You can still verify the local signature. An agent with access to your original project can still read it.

Enable it separately in each app. It does not isolate other agents, browsers or system services. Turn it off to receive updates again.

![Offline mode](media/veil-privacy-en.png)

### Verify the installer

Download the DMG and `veil-privacy-0.25.1.zip` for the same release. Extract the ZIP into an empty folder and put the DMG in that folder. Confirm the public key fingerprint through a separate trusted channel. Run the commands there in Terminal. If any check fails, stop.

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[Accessibility](media/veil-accessibility-en.png)

## Try one reversible edit

The task is to raise the fuel reserve for a Moonpost flight from 5% to 8%. The agent only needs `Reserve.swift`. Contact details and dispatch addresses can stay out of the copy.

[Download the seven sample files](examples/moonpost.zip) and follow [the local Git setup](examples/README.md). Use a fresh directory outside existing repositories.

1. Scan `flight/reserve` with `Moonpost` as a custom term. Four of seven files should be flagged.
2. Open that branch for masking. [Select only `Reserve.swift`](media/veil-scope-en.png), choose **Per Agent → Antigravity** and enable **Ultra**. No agent is launched by this choice.
3. [Compare both versions](media/veil-compare-en.png) in Veil. The names `landingReserve`, `usableFuel` and `safetyMargin` should be absent from the [masked copy](media/veil-ultra-en.png). The multiplier should still be visible.
4. Export to a new folder outside the repository. In the exported Swift file, change only `0.05` to `0.08` with a text editor.
5. Choose **Check edits**. Read the diff with original names, select `Reserve.swift` and choose **Save Separately…**. Compare the saved proposal with the original. The repository should still say `0.05`.

![Reviewing the proposed change with the function names restored](media/veil-review-en.png)

## Compare three proposals

Use **Per Session** for a fresh set of aliases each time. Choose **Per Agent** to give each recipient a separate copy and dictionary. Keep each proposal with its own dictionary. Save encrypted copies of the dictionaries before closing a session or transferring work.

![Separate copies for Codex, Claude Code and Antigravity](media/veil-agents-en.png)

The sample assigns 7% to Codex, 9% to Claude Code and 8% to Antigravity. These are test inputs. Compare the proposals against the same starting commit. Pick the 8% change and run the project’s tests before committing.

**Tools → Compare agents** · Refresh both copies, choose two agents and filter for different edits or files touched by only one agent. Compare restored names and reveal whitespace. A missing copy is not an empty result. This view only reads files. Return to the chosen copy, check the edits again and approve individual changes in the project plan.

![Compare agents](media/veil-choices-en.gif)

### Does Ultra use fewer tokens?

Open [the token comparison](media/veil-tokens-en.png). Compare Ultra with standard masking **and** the original. Shorter aliases can reduce the cost of masking, yet a small file can still take more tokens than its original. Counts vary by tokenizer and aliases. They do not measure provider charges or answer quality.

![New aliases · Token estimate](media/veil-tokens-en.png)

[Compare agents](media/veil-proposals-en.png)

## Protect the session with Guard

1. Open compatible versions of both apps under the same macOS user. Prepare the masked copy outside the source repository.
2. Choose **Protect this session with Guard**. Wait for confirmation and match the session ID in Agent Pulse. Check the actual snapshot status before relying on recovery.
3. For a [handoff](media/veil-guard-en.png), save other active dictionaries first. Choose **Transfer to Guard**. The receiving app reuses the copy and the aliases. Review your selection again. Permission to write does not transfer.
4. Review the proposed changes in Guard. Check the paths and backup before approving a write, or save separately. If space is low or the original has changed, stop and reassess.

![Protect the session with Guard](media/veil-guard-en.png)

[Guest macOS · Guard](media/veil-guest-en.png)

## Terminal and MCP

From the extracted Moonpost folder, after creating the demo branch, run these local checks.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

The CLI example uses the built-in rules and flags three files. The fourth match in the screenshot comes from adding the name `Moonpost`.

Use `"$veil" --help` for scope selection, encrypted packages, reviewing proposals, reporting and recovery. The CLI keeps separate session records from the app. A basic MCP configuration does not grant access to arbitrary folders.

In Guard, open **Settings → Health Check → Set up MCP** and configure Guard and Veil separately for the same client. Restart it and check `guard_status` and `veil_status`. For a protected handoff, enable **Protected tasks with approval** on both servers, restart the client and check `guard_preflight` and `veil_connected`.

For Antigravity, Claude Code, Gemini CLI or Kiro, `veil run` creates a one-time handoff. Check the code, recipient, masked task and files before approving. An unanswered prompt expires after 120 seconds. Cancel an unexpected request.

![Prompt · Codex CLI](media/veil-prompt-en.png)

![veil --help](media/cli.png)

## Continue after a break

Use **Health Check** to check Git, local policies, the tokenizer and recovery before a long task. In **Tools → Masking policy → Advanced privacy**, choose how names are assigned. A new preparation generates fresh aliases. Reopen an existing session to keep its dictionary.

In **Tools → Manage data…**, export the vault and keep the key separately. Verify the archive before clearing data. If a session was interrupted, reopen its receipt and check the commit and workspace before importing edits.

![Manage data · Veil vault](media/veil-vault-en.png)

## Limits and recovery

- This workflow targets selected Swift and TypeScript files from one commit. Git history, unrelated files and media stay out of the masked copy. Never send the dictionary, original comparison, local paths or unreviewed instructions with the copy.
- Names can change while structure, numbers, dependencies and behavior remain identifiable. Masked code may not compile. Review restored code and test it locally.
- A masked folder cannot isolate a process from the rest of the Mac. Use a separate guest with access only to the reviewed copy when isolation matters.
- A lost dictionary can make it impossible to recover the original names.

![Return edits · Return rules](media/veil-rules-en.png)
