# Veil

[![版本 0.25.1](badges/zh-Hant/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![測試 187/187](badges/zh-Hant/total.svg)](#安全性與透明度) [![個別測試 5/5](badges/zh-Hant/separate.svg)](#安全性與透明度) [![安全性與隱私權 8/8](badges/zh-Hant/checks.svg)](#安全性與透明度) [![macOS 已公證](badges/zh-Hant/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![報告 已簽署](badges/zh-Hant/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[開發者檢查與版本記錄](#安全性與透明度)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · **繁體中文** · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[使用手冊](https://suteki.github.io/veil/0.25.1/zh-Hant/)** · [下載 Mac 版](https://github.com/Suteki/veil/releases) · [版本說明 · 0.25.1](NOTES.zh-Hant.md)

**Veil** 是一款 macOS 應用程式，可遮罩專案中的內部名稱，讓你只與 AI 代理分享必要的程式碼。

從單一 Git 提交中選擇 Swift 或 TypeScript 檔案。Veil 會在您的 Mac 上建立一個獨立的副本，並將檔案、函數與變數名稱取代為別名。當代理返回其編輯內容時，Veil 會恢復原始名稱以便審查。您決定哪些內容會進入倉庫。

Veil 單獨運作。[AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) 提供會話監控、快照與回滾功能。

[GateCheck](https://github.com/Suteki/gatecheck) 以唯讀方式檢查 macOS 安全性設定、DNS 和 Git 儲存庫。

[首次使用](#從隱私檢查開始) · [使用情境](#分享程式碼以供審查) · [試用 Moonpost](#試一個可逆編輯) · [Veil + Guard](#使用-guard-保護會話) · [CLI / MCP](#terminal-與-mcp)

![選擇一個檔案、遮罩它、檢視乘數並準備移交](media/veil-flow-zh-Hant.gif)

*Moonpost 是一個虛構的遞送服務。這些是真實的 Veil 屏幕。此範例使用本地檔案編輯以及模擬的 Guard 接收器。你可以重複執行，且無需將代碼傳送至任何模型。*

**自動檢查無法 100% 保證隱私安全。** 傳送前請親自檢查每個檔案和任務說明。有權存取原始檔案夾的本機代理仍能讀取其中的內容。

Moonpost 的所有資料均為虛構，包括工作階段和卡片 ID。

## 從隱私檢查開始

在搭載 Apple 晶片且執行 macOS 14 或以上版本的 Mac 上開啟已簽署並通過公證的 DMG。將 **Veil** 拖入「應用程式」後開啟。你可以在[主畫面](media/veil-home-zh-Hant.png)上先執行 **隱私權檢查**，再建立副本。若要更改語言，請開啟工具列的地球圖示選單。

若舊版找不到此次更新，請儲存字典並結束 Veil。下載此版本的 DMG，取代「應用程式」中的 Veil 並重新開啟。往後可使用 App 內建的更新功能。

- 選擇一個資料夾以包含目前的檔案、隱藏項目以及本地編輯。選擇一個本地 Git 分支來檢視其已提交的檔案。分支選項會忽略未提交的編輯。
- 新增私人項目，例如產品名稱。開啟一個檢測項目以當地審查。檢查已跳過的檔案，並確認即使掃描未發現任何問題，仍會有相關限制。
- 導出所選區段或摘要為 PDF 或 TXT 報告。分享前請先閱讀報告。完成檢查並不代表該專案已安全。

**隱私權檢查 → 專案排除項目 → 使用 .gitignore 規則**

規則也適用於子資料夾和 Git 已追蹤的檔案。取消勾選即可一併檢查這些檔案。

![專案排除項目](media/veil-exclusions-zh-Hant.png)

`veil --no-gitignore audit ./`

![四個檔案被標記為已偵測到加入 Moonpost 至本地搜尋](media/veil-audit-zh-Hant.png)

## 分享程式碼以供審查

**最近的修改是否包含客戶名稱？** 將客戶名稱加入搜尋詞，對資料夾執行[隱私權檢查](media/veil-audit-zh-Hant.png)，再檢查分支。若只有資料夾出現相符結果，可能是尚未提交的修改。請查看兩次掃描略過的檔案。

**折扣公式屬於機密。** 閱讀[遮罩後的副本](media/veil-compare-zh-Hant.png)。若 `0.17` 仍會透露約定的折扣率，請排除該公式。另用虛構的折扣率撰寫測試交給代理程式，也要檢查工作說明。

**我需要兩份獨立的提案。** 從同一次提交為 [Codex 和 Claude Code](media/veil-agents-zh-Hant.png) 分別建立副本。保留每份副本對應的字典。還原名稱後，對兩份提案執行相同測試再做選擇。

**代理程式工作期間，同事已修正檔案。** [審查修改內容](media/veil-review-zh-Hant.png)並另存提案。與最新檔案比較，只合併缺少的變更，保留同事的修正。

**兩行看起來一樣，改了哪裡？** 審閱時開啟 **顯示空白字元**。圓點表示空格，⇥ 表示定位字元，↵ 表示換行。接受修改前請核對 Unicode 碼位。這些標記只會出現在預覽畫面。

![分享前 · 隱私權報告](media/veil-compare-zh-Hant.png)

[遮罩處理規則 · 數值處理](media/veil-policy-zh-Hant.png)

## 安全性與透明度

**0.25.1 · 2027-01-02** · 全部 187 項測試均已通過。首次執行時略過的 5 項測試已個別執行並全數通過。下表列出已簽署報告中的原始結果。

開發者會簽署此安裝程式的測試統計、壓力測試、安全性與隱私權檢查摘要。略過的測試會分開統計。

開發者的檢查僅涵蓋列出的建置版本與情境。檢查未分析加密流量的內容，也無法排除其他流程中傳輸資料的可能性。這些結果不代表獨立認證。

| 版本 | 建置版本 | 測試 · 項通過 | 已略過 | 安全性與隱私權 | 報告 |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### 離線模式

開啟 **Veil → 安全與隱私** 以查看 Mac 上有哪些資料會被儲存、當應用程式連線時的時間點，以及如何檢查已安裝的版本。啟用 **離線模式** 可暫停更新檢查、下載、遠端完整性驗證及反饋功能。不過您仍可驗證當地簽署。擁有對原始專案存取權限的代理程式仍可讀取該專案。

分別在每個應用程式中啟用。它不會隔離其他代理、瀏覽器或系統服務。若要接收更新，請關閉此功能。

![離線模式](media/veil-privacy-zh-Hant.png)

### 確認安裝程式

下載同一版本的 DMG 和 `veil-privacy-0.25.1.zip`。將 ZIP 解壓縮至空白檔案夾，並將 DMG 放入其中。透過另一個可信管道核對公開金鑰指紋。在「終端機」中進入該檔案夾並執行下列指令。如有任何檢查失敗，請停止操作。

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[輔助使用](media/veil-accessibility-zh-Hant.png)

## 試一個可逆編輯

任務是將 Moonpost 航班的燃油備份從 5% 提升至 8%。代理人僅需 `Reserve.swift`。聯絡資訊與派單地址可不列入內容。

[下載七個範例檔案](examples/moonpost.zip) 並依照 [本地 Git 設定指南](examples/README.md#繁體中文) 進行設定。請使用一個全新的資料夾，且該資料夾不得位於現有專案倉庫內。

1. 掃描 `flight/reserve` 並以 `Moonpost` 為自訂項目。應有七個檔案中標記四個。
2. 開啟該分支以進行遮罩。[僅選取 `Reserve.swift`](media/veil-scope-zh-Hant.png)，選擇 **依代理程式 → Antigravity** 並啟用 **Ultra**。此操作不會啟動代理程式。
3. [比較兩個版本](media/veil-compare-zh-Hant.png) 在 Veil 中。`landingReserve`、`usableFuel` 與 `safetyMargin` 這三個欄位應不會出現在 [遮罩複製版](media/veil-ultra-zh-Hant.png) 中。乘數仍應可見。
4. 導出至 repository 之外的新的資料夾。在導出的 Swift 檔案中，使用文字編輯器將 `0.05` 更改為 `0.08`。
5. 選擇 **檢查編輯**。以原始檔名閱讀差異，選取 `Reserve.swift`，然後選擇 **另存為…**。將儲存的提案與原始檔進行對比。倉庫版本仍應顯示為 `0.05`。

![檢視 proposed 變更並恢復函數名稱](media/veil-review-zh-Hant.png)

## 比較三個提案

使用 **每次會話** 會為每次提供全新的別名組。選擇 **每位代理** 可為每位收件人提供獨立的副本與詞典。請為每項提案保留獨立的詞典。在關閉會話或轉移工作前，請先儲存加密的詞典副本。

![為 Codex、Claude Code 與 Antigravity 建立獨立副本](media/veil-agents-zh-Hant.png)

樣本將 7% 分配給 Codex，9% 分配給 Claude Code，以及 8% 分配給 Antigravity。這些是測試輸入。將所有提案與相同的起始提交進行對比。選擇 8% 的變更，並在提交前運行專案的測試。

**工具 → 比較代理程式** · 重新整理兩份副本，選取兩個代理程式，篩選相異的編輯或僅一方修改過的檔案。檢查還原的名稱並顯示空白字元。缺少副本時無法判斷是否有變更。比較為唯讀操作。返回選取的副本，再次檢查編輯，並在專案計畫中逐項確認變更。

![比較代理程式](media/veil-choices-zh-Hant.gif)

### Ultra 模式能減少權杖用量嗎？

開啟 [token 對比](media/veil-tokens-zh-Hant.png)。比較 Ultra 與標準遮罩 **以及** 原始版本。較短的別名可降低遮罩成本，但即使文件較小，仍可能需要比原始版本更多的 token。不同 tokenizer 與別名的設定會導致數值有所差異。這些數值並不代表提供者費用或回答品質。

![新別名 · 權杖估算](media/veil-tokens-zh-Hant.png)

[比較代理程式](media/veil-proposals-zh-Hant.png)

## 使用 Guard 保護會話

1. 開啟相同 macOS 使用者下的兩個相容版本應用程式。將遮罩複製檔準備於來源倉庫之外。
2. 選擇 **使用 Guard 保護此會話**。等待確認，並在 Agent Pulse 中匹配會話 ID。在仰賴復原之前，請確認實際的快照狀態。
3. 對於 [handoff](media/veil-guard-zh-Hant.png)，請先儲存其他目前使用的詞典。選擇 **傳輸至 Guard**。接收端應用程式會重用該複製檔與別名。請再次確認您的選擇。寫入權限不會隨之傳遞。
4. 檢查 Guard 中的 proposed changes。確認路徑並備份，再批准寫入，或另存為獨立檔案。若空間不足或原始檔案已變更，請中止並重新評估。

![使用 Guard 保護會話](media/veil-guard-zh-Hant.png)

[macOS 虛擬機器 · Guard](media/veil-guest-zh-Hant.png)

## Terminal 與 MCP

從提取的 Moonpost folder 中，建立 demo 分支後，執行這些本地檢查。

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

CLI 之範例使用內建規則並傳入三個檔案。圖示中的第四個匹配項目，是因為新增了名稱 `Moonpost` 所致。

使用 `"$veil" --help` 來選擇範圍、加密套件、檢視提案、報告及恢復。CLI 會維護與應用程式分離的會話記錄。基本的 MCP 佈署不會授予對任意資料夾的存取權。

在 Guard 中開啟 **設定 → 健康檢查 → 設定 MCP**，為同一個用戶端分別設定 Guard 和 Veil。重新啟動用戶端，檢查 `guard_status` 和 `veil_status`。若要進行受保護的交接，請在兩個伺服器上啟用 **有批准的保護任務**，重新啟動用戶端並檢查 `guard_preflight` 和 `veil_connected`。

針對 Antigravity、Claude Code、Gemini CLI 或 Kiro，執行 `veil run` 會產生一次性的交遞。審批前請確認程式碼、收件人、掩碼任務及檔案內容。未回應的提示將在 120 秒後過期。若遇到意外請求，請立即中止。

![提示 · Codex CLI](media/veil-prompt-zh-Hant.png)

![veil --help](media/cli.png)

## 續接一段休息後

使用 **Health Check** 檢查 Git、本地策略、分詞器以及恢復狀態，以備長時間任務。在 **工具 → 隱私遮罩策略 → 高階隱私** 中選擇名稱的分配方式。新建準備流程會產生新的別名。重新開啟已有會話可保留其詞典。

在 **工具 → 管理資料…** 中，匯出金鑰倉並將金鑰另行保存。匯出歸檔後請先驗證，再清除資料。若會話中斷，請重新開啟該會話的收據，並檢查提交紀錄與工作空間，再導入編輯內容。

![管理資料 · Veil 保險庫](media/veil-vault-zh-Hant.png)

## 限制與恢復

- 此工作流針對來自單一提交的選定 Swift 與 TypeScript 檔案。Git 歷史紀錄、無關檔案及媒體將不會包含在遮罩複製中。絕不將字典、原始對比、本地路徑或未審核的指令與複製內容一同傳送。
- 名稱可能變更，但結構、數值、依賴關係及行為仍可辨識。遮罩程式碼可能無法編譯。請檢視恢復的程式碼並在本地進行測試。
- 一個被掩蓋的資料夾無法將過程與 Mac 的其他部分隔離。當隔離至關重要時，請使用獨立的虛擬環境，僅能存取已審核的複製檔。
- 一本遺失的詞典可能導致無法恢復原始名稱。

![取回變更 · 變更取回規則](media/veil-rules-zh-Hant.png)
