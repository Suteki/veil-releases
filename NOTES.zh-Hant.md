# Veil 0.25.1

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · **繁體中文** · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[使用手冊](https://suteki.github.io/veil/0.25.1/zh-Hant/)** · [README](README.zh-Hant.md)

Veil 會為選取的 Swift 與 TypeScript 檔案從一個 Git 提交中製作一份複製檔。將遮罩後的複製檔提供給代理，然後以原始檔名恢復的方式審查其編輯內容。

## 0.25.1 更新內容

- **隱私權檢查 → 專案排除項目 → 使用 .gitignore 規則** · 規則也適用於子資料夾和 Git 已追蹤的檔案。取消勾選即可一併檢查這些檔案。
- CLI · `veil --no-gitignore audit ./`

若舊版找不到此次更新，請儲存字典並結束 Veil。下載此版本的 DMG，取代「應用程式」中的 Veil 並重新開啟。往後可使用 App 內建的更新功能。

## 安全性與隱私權檢查

**測試** · 182 項通過 · 5 已略過

**安全性與隱私權** · 8/8 · `veil-privacy-0.25.1.zip`

## 選擇要分享的內容

- 掃描資料夾或本地分支以檢測敏感資訊。新增專案條款，並輸出 PDF 或 TXT 報告。
- 僅選擇任務所需的檔案。每項任務生成新的別名，或為每位代理維護獨立的詞典。將 Ultra token 估計值與原始遮罩及標準遮罩進行對比。
- 檢視送出的任務與程式碼。局部審查所提變更，並先將其分別儲存，再決定是否提交。
- 單獨使用 Veil，或連接 AI Integrity Guard 以取得快照與回滾。

## 控制正在執行的任務

- 讀取倉庫、掃描私人細節並準備副本時，會顯示當前進度、旋轉指示器以及耗時。可按取消或按 ESC 離開待審核狀態。遲到的結果無法重新開啟已關閉的面板，亦無法覆蓋較新的選擇。
- CLI 與 MCP 檢視視窗會顯示剩餘時間。Veil 在未獲批准或其 MCP 用戶端斷開連線的情況下，會在 120 秒後拒絕掩蔽情境請求。
- 停止代理後，請等待其流程完全結束，再重複使用該資料夾。啟動另一個受保護運行前，請先確認 Guard 的連線狀態。

## 試試看

使用 [七個 Moonpost 檔案](examples/moonpost.zip) 來審核一個分支，隱藏一個計算過程，並比較三個提案。此指南說明如何維護詞典、轉移會話以及保存提案，而不會改變原始資料。

## 語言

介面、警告、報告、指南以及 Moonpost 演示皆提供 15 種語言。請使用頁面頂部的連結來切換語言。

## 安裝

使用已簽署的 DMG 檔案於 Apple Silicon 與 macOS 14 或更新版本上。該應用程式亦會使用 DMG 檔案進行自動更新。ZIP 檔案則包含相同應用程式，供手動安裝使用。若要驗證磁碟映像，請將 `SHA256SUMS` 下載至相同資料夾內，並在該資料夾中執行下列指令。

```sh
grep '  Veil-0.25.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

掃描無法 100% 保證隱私安全。分享前，請親自檢查遮罩後的程式碼與工作說明。
