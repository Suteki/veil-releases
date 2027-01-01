# Veil 0.24.2.1

**English** · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[User guide](https://suteki.github.io/veil/0.24.2.1/en/)** · [README](README.md)

Veil prepares a copy of selected Swift and TypeScript files from one Git commit. Give an agent the masked copy, then review its edits with the original names restored.

## New in 0.24.2.1

- The review now flags invisible characters and changes to spacing alone. Move between files and edits with the arrows.
- Select a whole file or individual changes. Both paths of a renamed file stay selected together.
- **Theme → Accessibility** offers three color vision profiles and a monochrome palette. Turn on patterns or increase contrast. Progress indicators respect Reduce Motion.
- Opening Veil again returns to your active workspace. You can cancel a vault refresh or close its panel without interrupting a write.
- Veil saves reports with owner-only permissions and replaces an existing file only after the export finishes. Reports remain unencrypted.

If an older Veil cannot find this release, save your dictionaries and quit Veil. Download the DMG here, replace Veil in Applications once and reopen it. Use the built-in updater next time.

## Security and privacy checks

**Tests** · 165 passed · 5 skipped

**Security & privacy** · 8/8 · `veil-privacy-0.24.2.1.zip`

## Choose what to share

- Scan a folder or local branch for sensitive details. Add project terms and export a PDF or TXT report.
- Select only the files needed for a task. Generate fresh aliases per session or separate dictionaries for each agent. Compare Ultra token estimates with the original and standard masking.
- Inspect the outgoing task and code. Review proposed changes locally and save them separately before deciding what to commit.
- Use Veil on its own or connect AI Integrity Guard for snapshots and rollback.

## Control a running task

- Reading a repository, scanning for private details and preparing a copy show the current step, a spinner and elapsed time. Cancel or press Esc to leave a pending review. A late result cannot reopen a dismissed panel or overwrite a newer selection.
- The CLI and MCP review windows show the time remaining. Veil declines a masked context request after 120 seconds without approval or if its MCP client disconnects.
- After stopping an agent, wait for its process to exit before reusing the folder. Check Guard’s connection before starting another protected run.

## Try it

Use the [seven Moonpost files](examples/moonpost.zip) to audit a branch, mask one calculation and compare three proposals. The guide explains how to keep the dictionary, transfer a session and save a proposal without changing the source.

## Languages

The interface, warnings, reports, guides and Moonpost demos are available in all 15 languages. Use the links at the top of this page to switch languages.

## Install

Use the signed DMG on Apple silicon with macOS 14 or later. The app also uses the DMG for automatic updates. The ZIP contains the same app for manual installation. To verify the disk image, download `SHA256SUMS` into the same folder and run this command there.

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

No scan guarantees 100% privacy. Read the masked code and task yourself before sharing.
