# Veil 0.22.1

**English** · [Українська](NOTES.uk.md) · [Español](NOTES.es.md) · [Deutsch](NOTES.de.md) · [Guide and demo](README.md)

Veil prepares a copy of selected Swift and TypeScript files from one Git commit. Give an agent the masked copy, then review its edits with the original names restored.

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

The interface, warnings, reports and Moonpost demos are available in English, Ukrainian, Spanish and German.

## Install

Use the signed DMG on Apple silicon with macOS 14 or later. The app also uses the DMG for automatic updates. The ZIP contains the same app for manual installation. To verify the disk image, download `SHA256SUMS` into the same folder and run this command there.

```sh
grep '  Veil-0.22.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

No scan guarantees 100% privacy. Read the masked code and task yourself before sharing.
