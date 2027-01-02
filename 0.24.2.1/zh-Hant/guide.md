# Veil · 0.24.2.1

[使用手冊](https://suteki.github.io/veil/0.24.2.1/zh-Hant/) · [下載 Mac 版](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### 快速入門

- [概覽](#overview)
- [從隱私檢查開始](#install)
- [分享程式碼以供審查](#cases)
- [限制與恢復](#limits)

### 範例專案

- [Moonpost · Git](#moonpost-git)
- [試一個可逆編輯](#moonpost)
- [比較三個提案](#compare)

### 操作指南

- [示範 · 遮罩處理與還原](#v-demo)
- [隱私權檢查 · 預設跳過原因](#v-audit)
- [分支與檔案 · 依賴項目](#v-scope)
- [遮罩處理規則 · 數值處理](#v-numbers)
- [新別名 · 權杖估算](#v-rotation)
- [分享前 · 隱私權報告](#v-export)
- [依代理程式 · 比較代理程式](#v-recipients)
- [其他代理程式的副本 · ZIP](#v-zip)
- [提示 · Codex CLI](#v-codex)
- [使用 Guard 保護此工作階段](#v-guard)
- [macOS 虛擬機器 · Guard](#v-guest)
- [取回變更 · 變更取回規則](#v-return)
- [顯示空白字元](#review-changes)
- [查閱專案計畫 · 還原](#v-apply)
- [繼續工作階段 · 加密保險庫](#v-recovery)
- [管理資料 · Veil 保險庫](#v-vault)
- [健康檢查 · 報告](#v-diagnostics)
- [應用完整性 · Veil 更新](#v-updates)
- [使用 Guard 保護會話](#connected)
- [續接一段休息後](#recovery)

### 參考資料

- [快速鍵與偏好設定](#shortcuts)
- [輔助使用](#accessibility)
- [Terminal 與 MCP](#terminal)
- [CLI 參考](#cli-reference)
- [MCP 工具](#mcp-tools)
- [離線模式](#offline)
- [控制正在執行的任務](#cancel)
- [版本說明](#release)

<a id="overview"></a>

## 概覽

**Veil** 是一款 macOS 應用程式，可遮罩專案中的內部名稱，讓你只與 AI 代理分享必要的程式碼。

從單一 Git 提交中選擇 Swift 或 TypeScript 檔案。Veil 會在您的 Mac 上建立一個獨立的副本，並將檔案、函數與變數名稱取代為別名。當代理返回其編輯內容時，Veil 會恢復原始名稱以便審查。您決定哪些內容會進入倉庫。

Veil 單獨運作。[AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/zh-Hant/) 提供會話監控、快照與回滾功能。

[GateCheck](https://github.com/Suteki/gatecheck) 以唯讀方式檢查 macOS 安全性設定、DNS 和 Git 儲存庫。

![選擇一個檔案、遮罩它、檢視乘數並準備移交](../media/veil-flow-zh-Hant.gif)

*Moonpost 是一個虛構的遞送服務。這些是真實的 Veil 屏幕。此範例使用本地檔案編輯以及模擬的 Guard 接收器。你可以重複執行，且無需將代碼傳送至任何模型。*

**自動檢查無法 100% 保證隱私安全。** 傳送前請親自檢查每個檔案和任務說明。有權存取原始檔案夾的本機代理仍能讀取其中的內容。

<a id="install"></a>

## 從隱私檢查開始

[下載 Mac 版 · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

若舊版 Veil 無法更新，請手動安裝一次最新版。先儲存字典並結束 Veil，再替換「應用程式」中的 App。重新開啟並檢查版本。

再次開啟 App 會返回同一 macOS 帳號的使用中視窗。CLI 和 MCP 可同時執行。

在搭載 Apple 晶片且執行 macOS 14 或以上版本的 Mac 上開啟已簽署並通過公證的 DMG。將 **Veil** 拖入「應用程式」後開啟。你可以在[主畫面](../media/veil-home-zh-Hant.png)上先執行 **隱私權檢查**，再建立副本。若要更改語言，請開啟工具列的地球圖示選單。

![Veil](../media/veil-home-zh-Hant.png)

- 選擇一個資料夾以包含目前的檔案、隱藏項目以及本地編輯。選擇一個本地 Git 分支來檢視其已提交的檔案。分支選項會忽略未提交的編輯。
- 新增私人項目，例如產品名稱。開啟一個檢測項目以當地審查。檢查已跳過的檔案，並確認即使掃描未發現任何問題，仍會有相關限制。
- 導出所選區段或摘要為 PDF 或 TXT 報告。分享前請先閱讀報告。完成檢查並不代表該專案已安全。

![隱私權檢查](../media/veil-scan-zh-Hant.png) ![隱私權檢查 · 預設跳過原因](../media/veil-audit-zh-Hant.png)

<a id="cases"></a>

## 分享程式碼以供審查

**最近的修改是否包含客戶名稱？** 將客戶名稱加入搜尋詞，對資料夾執行[隱私權檢查](../media/veil-audit-zh-Hant.png)，再檢查分支。若只有資料夾出現相符結果，可能是尚未提交的修改。請查看兩次掃描略過的檔案。

![隱私權檢查 · 預設跳過原因](../media/veil-audit-zh-Hant.png)

**折扣公式屬於機密。** 閱讀[遮罩後的副本](../media/veil-compare-zh-Hant.png)。若 `0.17` 仍會透露約定的折扣率，請排除該公式。另用虛構的折扣率撰寫測試交給代理程式，也要檢查工作說明。

![查閱並建立… → 對比 → 顯示原始檔案](../media/veil-compare-zh-Hant.png)

**我需要兩份獨立的提案。** 從同一次提交為 [Codex 和 Claude Code](../media/veil-agents-zh-Hant.png) 分別建立副本。保留每份副本對應的字典。還原名稱後，對兩份提案執行相同測試再做選擇。

![依代理程式 · 比較代理程式](../media/veil-agents-zh-Hant.png)

**代理程式工作期間，同事已修正檔案。** [審查修改內容](../media/veil-review-zh-Hant.png)並另存提案。與最新檔案比較，只合併缺少的變更，保留同事的修正。

![取回變更](../media/veil-review-zh-Hant.png)

<a id="limits"></a>

## 限制與恢復

- 此工作流針對來自單一提交的選定 Swift 與 TypeScript 檔案。Git 歷史紀錄、無關檔案及媒體將不會包含在遮罩複製中。絕不將字典、原始對比、本地路徑或未審核的指令與複製內容一同傳送。
- 名稱可能變更，但結構、數值、依賴關係及行為仍可辨識。遮罩程式碼可能無法編譯。請檢視恢復的程式碼並在本地進行測試。
- 一個被掩蓋的資料夾無法將過程與 Mac 的其他部分隔離。當隔離至關重要時，請使用獨立的虛擬環境，僅能存取已審核的複製檔。
- 一本遺失的詞典可能導致無法恢復原始名稱。

![遮罩處理規則](../media/veil-policy-zh-Hant.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[下載七個範例檔案](../examples/moonpost.zip)

月球配送團隊想把降落時的備用燃料從 5% 提高到 8%。ZIP 包含 Swift 和 TypeScript 範例程式碼、設定及使用保留網域的虛構聯絡資料，不含登入憑證或 Git 歷史紀錄。

在現有儲存庫外建立新的檔案夾，將 ZIP 解壓縮到該處。確認已安裝 Git，開啟「終端機」並切換至解壓縮後的 `Moonpost` 檔案夾，執行下列指令。測試用的姓名和電子郵件地址僅套用於這次提交。

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![分支與檔案](../media/veil-scope-zh-Hant.png)

<a id="moonpost"></a>

## 試一個可逆編輯

任務是將 Moonpost 航班的燃油備份從 5% 提升至 8%。代理人僅需 `Reserve.swift`。聯絡資訊與派單地址可不列入內容。

[下載七個範例檔案](../examples/moonpost.zip) 並依照 [本地 Git 設定指南](#moonpost-git) 進行設定。請使用一個全新的資料夾，且該資料夾不得位於現有專案倉庫內。

1. 掃描 `flight/reserve` 並以 `Moonpost` 為自訂項目。應有七個檔案中標記四個。

   ![1 · 隱私權檢查 · 預設跳過原因](../media/veil-audit-zh-Hant.png)

2. 開啟該分支以進行遮罩。[僅選取 `Reserve.swift`](../media/veil-scope-zh-Hant.png)，選擇 **依代理程式 → Antigravity** 並啟用 **Ultra**。此操作不會啟動代理程式。

   ![2 · 分支與檔案](../media/veil-scope-zh-Hant.png)

3. [比較兩個版本](../media/veil-compare-zh-Hant.png) 在 Veil 中。`landingReserve`、`usableFuel` 與 `safetyMargin` 這三個欄位應不會出現在 [遮罩複製版](../media/veil-ultra-zh-Hant.png) 中。乘數仍應可見。

   ![3 · 查閱並建立… → 對比 → 顯示原始檔案](../media/veil-compare-zh-Hant.png)

4. 導出至 repository 之外的新的資料夾。在導出的 Swift 檔案中，使用文字編輯器將 `0.05` 更改為 `0.08`。

   ![4 · Ultra · 新別名 · 權杖估算](../media/veil-ultra-zh-Hant.png)

5. 選擇 **檢查編輯**。以原始檔名閱讀差異，選取 `Reserve.swift`，然後選擇 **另存為…**。將儲存的提案與原始檔進行對比。倉庫版本仍應顯示為 `0.05`。

   ![5 · 取回變更](../media/veil-review-zh-Hant.png)

<a id="compare"></a>

## 比較三個提案

使用 **每次會話** 會為每次提供全新的別名組。選擇 **每位代理** 可為每位收件人提供獨立的副本與詞典。請為每項提案保留獨立的詞典。在關閉會話或轉移工作前，請先儲存加密的詞典副本。

![依代理程式 · 比較代理程式](../media/veil-agents-zh-Hant.png)

樣本將 7% 分配給 Codex，9% 分配給 Claude Code，以及 8% 分配給 Antigravity。這些是測試輸入。將所有提案與相同的起始提交進行對比。選擇 8% 的變更，並在提交前運行專案的測試。

![取回變更](../media/veil-review-zh-Hant.png)

### Ultra 模式能減少權杖用量嗎？

開啟 [token 對比](../media/veil-tokens-zh-Hant.png)。比較 Ultra 與標準遮罩 **以及** 原始版本。較短的別名可降低遮罩成本，但即使文件較小，仍可能需要比原始版本更多的 token。不同 tokenizer 與別名的設定會導致數值有所差異。這些數值並不代表提供者費用或回答品質。

![新別名 · 權杖估算](../media/veil-tokens-zh-Hant.png)

<a id="v-demo"></a>

## 示範 · 遮罩處理與還原

使用內建示範走一遍從準備到還原的完整流程，不需要模型。下載版 Moonpost 專案的練習任務不同。

1. **示範 → 預覽副本** `Reserve.swift`

   ![1 · Veil](../media/veil-home-zh-Hant.png) ![1 · 分支與檔案](../media/veil-scope-zh-Hant.png)

2. **查閱並建立… → 對比 → 建立副本** 確認預覽並建立檔案夾，在匯出的 Swift 檔案中只將 `+` 取代為 `-`。

   ![2 · 查閱並建立… → 對比 → 顯示原始檔案](../media/veil-compare-zh-Hant.png)

3. **檢查編輯內容 → 單獨儲存…** 請選擇一個位於來源資料夾與代理複製之外的可寫資料夾。

   ![3 · 取回變更](../media/veil-review-zh-Hant.png)

4. **開啟結果** 比較兩個檔案。儲存的提案應只變更運算子，範例儲存庫中仍是 `+`。

   ![4 · 開啟結果](../media/veil-saved-zh-Hant.png)

<a id="v-audit"></a>

## 隱私權檢查 · 預設跳過原因

用相同的詞彙檢查兩次。如果只有檔案夾出現相符項目，內容可能來自 Git 忽略的檔案或尚未提交的修改。

1. **工具 → 隱私權檢查 → folder** 包含隱藏檔案、本地編輯以及 Git 忽略的檔案。跳過 .git 元資料。

   ![1 · Veil](../media/veil-home-zh-Hant.png)

2. **Git 分支** 檢查單一本地分支的末端，不會切換分支。排除歷史記錄和本地編輯。

3. **想要搜尋的其他名稱** 商標、客戶或內部名稱，以逗號分隔. `Moonpost, Skylark`。可使用最多 128 個名稱，包含策略詞彙，每名稱最多 256 字節。

   ![2–3 · 隱私權檢查](../media/veil-scan-zh-Hant.png)

4. **檢查 → 建議先查看** 先檢視潛在的機密資料，以及自訂詞語的匹配結果。

5. **跳過** 單獨檢視跳過的項目。檢查檔名及 UTF-8 文字內容，每檔最多 1 MiB，用以檢測金鑰、密碼、位址、本地路徑、元資料及隱藏字元。最多支援 100,000 項與 256 MiB 內容。

   ![4–5 · 隱私權檢查 · 預設跳過原因](../media/veil-audit-zh-Hant.png)

**報告 · PDF / TXT** 列表篩選條件不會限制報告範圍。報告僅使用代碼與行號，無路徑或檔案內容。Veil 僅在記憶體中保留結果。

![報告 · PDF / TXT](../media/veil-audit-report-zh-Hant.png)

**清除結果** 此操作將清除結果與檢查設定。檔案與儲存的報告將保留在磁碟上。

這項檢查無法提供 100% 的保證。分享前請手動檢查檔案。

<a id="v-scope"></a>

## 分支與檔案 · 依賴項目

搬運 Git 資料夾或按 ⌘O。選擇一個分支及來自單次提交的檔案。複製的內容不包含本地編輯。

1. **搜尋路徑** · `Reserve.swift`。核對提交 ID。搜尋檔案不會取消先前的選取。

2. **僅限所選項目** 可選取最多 40 個檔案，總大小為 1 MiB。對於複雜程式碼，請減少選取數量。

   ![1–2 · 搜尋路徑](../media/veil-scope-zh-Hant.png)

3. **工具 → 依賴項目 → 開始檔案 → 搜尋依賴關係** 先勾選候選檔案，再指定起始檔案並檢查建議的範圍。手動處理缺漏的匯入項目。

4. **更換選項並審核** Veil 僅讀取提交中選定的檔案。依賴建議為近似值，請審查後執行測試。

   ![3–4 · 分支與檔案 · 依賴項目](../media/veil-context-zh-Hant.png)

**未找到符合這些過濾條件的檔案** · **顯示所有檔案** 若無法選取某個檔案，請檢查副檔名和大小。空白檔案和超過 256 KiB 的檔案會被排除。剷除其他檔案以騰出空間。檔案數量與總大小均有限制。

**重新載入分支並清除選擇** 這支分支已變更。請刷新清單並重新選擇分支。

<a id="v-numbers"></a>

## 遮罩處理規則 · 數值處理

預覽前設定政策。若程式碼含有 `0.17` 這類機密費率，請先判斷代理程式是否需要實際數值。

1. **工具 → 遮罩處理規則** 標準維持簡單數值。嚴格維持短數值。最大值會取代所有數值。恢復後請重新確認運算。

   ![1 · 工具 → 遮罩處理規則](../media/veil-policy-zh-Hant.png)

2. **自訂 → 數值處理** 小型任務可以降低檔案數上限。若可使用編譯器檢查，請保持開啟。

   ![2 · 自訂 → 數值處理](../media/veil-numbers-zh-Hant.png)

3. **限制詞彙，每行一個** `Moonpost` ↵ `Skylark`.

4. **應用策略** 管理員可設定更嚴格的限制。這些設定會持續到視窗關閉為止。

   ![3–4 · 限制詞彙，每行一個](../media/veil-terms-zh-Hant.png)

**預覽副本 → 隱私權報告 → 對比** 這份報告僅涵蓋檔案。專案的碼結構與依賴關係可能揭露專案資訊。請另覓提示進行檢視。

![查閱並建立… → 對比 → 顯示原始檔案](../media/veil-compare-zh-Hant.png)

<a id="v-rotation"></a>

## 新別名 · 權杖估算

建立檔案夾前試用另一組名稱，比較兩次結果。

1. **工具 → 遮罩處理規則 → 進階隱私權 → 依工作階段** 每個會話會有全新的詞典。傳輸至 Veil 或 Guard 會保留原有詞典。

   ![1 · 工具 → 遮罩處理規則 → 進階隱私權 → 依工作階段](../media/veil-policy-zh-Hant.png)

2. **Ultra · 短別名** 最常見的名稱有最短的別名。你的檔案選擇、縮排和隱私規則保持不變。shorter name 會更可能在不同會話中重複出現。Veil 會檢查當前會話中各代理的副本之間是否有重疊。

   ![2 · Ultra · 短別名](../media/veil-scope-zh-Hant.png)

3. **預覽副本 → 新別名 → 比較副本** 相似的程式碼結構即使更動名稱，仍能揭露專案。

   ![3 · 預覽副本 → 新別名 → 比較副本](../media/veil-ultra-zh-Hant.png)

4. **隱私權報告 → 總結** 比較原始檔、標準副本和目前副本的詞元數。即使縮短名稱，副本仍可能比原始檔耗用更多詞元。僅包含檔案內容。提示、回覆、快取及重複讀取均不包含。不同模型可能會計算不同的標記數。

   ![4 · 新別名 · 權杖估算](../media/veil-tokens-zh-Hant.png)

<a id="v-export"></a>

## 分享前 · 隱私權報告

在本機逐一檢查檔案。即使改了所有函式名稱，匯入的模組也可能透露品牌。

1. **往返驗證通過** 這表示 Veil 能在修改前還原原始檔。這項檢查無法判斷審查者能推論出什麼資訊。

   ![1 · Ultra · 新別名 · 權杖估算](../media/veil-ultra-zh-Hant.png)

2. **查閱並建立… → 對比 → 顯示原始檔案** 代碼結構與依賴關係可能識別此專案。請分別檢視副本與提示內容。本報告涵蓋準備導出的檔案。

   ![2 · 查閱並建立… → 對比 → 顯示原始檔案](../media/veil-compare-zh-Hant.png)

3. **建立副本** 逐一檢查檔案，勾選確認框，再選取儲存庫外的空檔案夾。本機代理程式仍可能讀取原始檔案。如需隔離，請只在 macOS 虛擬機器中打開副本。

   ![3 · 建立副本](../media/veil-confirmation-zh-Hant.png)

4. **工具 → 儲存字典** 還原原始名稱需要字典或復原碼。請將復原碼存放在工作區檔案夾之外。

   ![4 · 繼續工作階段 · 加密保險庫](../media/veil-library-zh-Hant.png)

**打開副本** 僅分享生成的資料夾。保留檔名與別名。檢視編輯內容，並在關閉前檢查詞典。

這項檢查無法提供 100% 的保證。分享前請手動檢查檔案。

<a id="v-recipients"></a>

## 依代理程式 · 比較代理程式

給兩位審查者相同的起始版本，分別使用獨立字典。選取收件者並為每人建立檔案夾。

1. **工具 → 遮罩處理規則 → 進階隱私權 → 依代理程式** 每個代理都有自己的別名與資料夾。切換回來以取得該代理的編輯內容。

   ![1 · 工具 → 遮罩處理規則 → 進階隱私權 → 依代理程式](../media/veil-policy-zh-Hant.png)

2. **Codex → Claude Code → Codex** 新的複製檔使用相同的提交，並擁有獨立的名稱與恢復碼。第一代理的編輯仍保留在當前會話中。

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-zh-Hant.png)

3. **檢查編輯內容** 將修改儲存到各自的副本後，為每位收件者重複檢查。

   ![3 · 檢查編輯內容](../media/veil-review-zh-Hant.png)

4. **工具 → 比較代理程式** 每份檔案的上次檢視。編輯後請再次確認。

   ![4 · 依代理程式 · 比較代理程式](../media/veil-agents-zh-Hant.png)

**結束工作階段** 所有代理程式的字典都將關閉。請儲存每個副本的復原碼或字典。檔案夾會保留在磁碟上。

<a id="v-zip"></a>

## 其他代理程式的副本 · ZIP

對外審查時從既有的工作檔案夾開始。切勿把復原碼放進要傳送的壓縮檔。

1. **工具 → 其他代理程式的副本… → 代理程式** 另一個代理將取得獨立副本。

   ![1 · 工具 → 其他代理程式的副本… → 代理程式](../media/veil-zip-zh-Hant.png)

2. **格式化 → ZIP 檔案無來源元資料** ZIP 壓縮檔僅包含預覽檔案。原始時間戳及隱藏的 Finder 資料已排除。此壓縮檔未加密。

3. **我已檢查新副本 → 建立副本** 外部執行不會繼承 Guard 的保護。請在 Veil 中恢復會話以啟用保護。

   ![2–3 · 格式化 → ZIP 檔案無來源元資料](../media/veil-format-zh-Hant.png)

4. **私密復原碼** 單獨保存此代碼。僅將副本提供給代理程式。若要檢視編輯內容，請選擇相同的分支、檔案與策略，然後點選「繼續」。請先解壓 ZIP 檔。

   ![4 · 私密復原碼](../media/veil-receipt-zh-Hant.png)

**繼續… → 選擇副本 → 檢查編輯內容** 請檢查回傳碼、分支、提交紀錄、策略及所選檔案。

<a id="v-codex"></a>

## 提示 · Codex CLI

若要直接提出要求，請安裝 Codex CLI 並使用 Codex 的專用副本。建立前先檢查政策。

1. **工具 → 遮罩處理規則 → 允許通過 Codex 的請求及賓客網路連接 → 應用策略** Codex CLI 會在此 Mac 上執行，並將任務和工作區內容傳送給服務供應商。啟動前會檢查指令對原始檔案的存取權限。這不是虛擬機器。

   ![1 · 工具 → 遮罩處理規則 → 允許通過 Codex 的請求及賓客網路連接 → 應用策略](../media/veil-terms-zh-Hant.png)

2. **提示 → 任務或編譯訊息 → 預覽精確請求** 將客戶姓名換成角色，移除編譯器訊息中的路徑，再逐行核對即將傳送的文字。

   ![2 · 提示 → 任務或編譯訊息 → 預覽精確請求](../media/veil-draft-zh-Hant.png)

3. **我已檢查要求與副本 → 傳送至 Codex** 只有在副本和訊息都可以傳送到這部 Mac 以外時才核准。

   ![3 · 我已檢查要求與副本 → 傳送至 Codex](../media/veil-consent-zh-Hant.png)

**重寫於 Mac · 建議名稱** 地方建議需依賴 Apple 裝置端模型；手動貼上與直接對話功能不在 Veil 規範內。

**本會話策略已禁用網路請求。** 請先儲存字典並檢查政策，再準備新的工作階段。請遵守管理員的限制。

**停止請求** 請求已中止。請檢查是否已有變更被寫入。

<a id="v-guard"></a>

## 使用 Guard 保護此工作階段

在同一部 Mac 上開啟 Guard，在 Veil 中建立檔案夾。連線成功不代表已有專案快照。

1. **檢查連線 → 使用 Guard 保護此工作階段** Pulse 接收到計數資料。Guard 會在寫入專案前取得快照。

2. **工作階段統計** 在 Pulse 核對工作階段 ID。核准寫入前確認路徑和可用空間。

   ![1–2 · 檢查連線 → 使用 Guard 保護此工作階段](../media/veil-guard-zh-Hant.png)

3. **傳送至 Guard** 只會移轉使用中的副本。其他代理程式的字典將會關閉。請先儲存這些字典或對應的復原碼。

4. **移轉工作階段** 字典、工作區路徑和變更取回規則會移轉至此 Mac 上的另一個 App。副本留在原處。確認後，此視窗會釋放工作階段。請在套用變更前再次檢查。

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-zh-Hant.png)

**尚未確認 Guard 工作階段保護** 保護尚未確認。Codex 的請求與專案寫入已暫停。

未確認。請在寫入前先確認兩個視窗。

<a id="v-guest"></a>

## macOS 虛擬機器 · Guard

在 Guard 的 Veil 畫面中啟動客體系統。請使用相容的收件者和已匯出的檔案夾。

1. **Guard · Veil → 工具 → macOS 虛擬機器** 選擇一個已準備好的清潔 APFS macOS 影像，且無個人資料。Veil 會建立克隆。未啟用系統過濾。NAT 可達本地位址。

2. **代理程式 → 允許賓客透過 NAT 進行網路通訊** 本機任務請保持網路關閉。切勿在客體系統掛載原始儲存庫。

3. **請選擇基礎目錄並啟動複製** 在客體系統中，將檔案從 `Input` 複製到 `Export/Project`。在 `Export/Project` 中開啟終端機並啟動代理程式。編輯完成後關閉客體系統。

   ![1–3 · macOS 虛擬機器 · Guard](../media/veil-guest-zh-Hant.png)

4. **迴圈結果** 檢查傳回的檔案，拒絕非預期的新增內容。

   ![4 · 迴圈結果](../media/veil-review-zh-Hant.png)

<a id="v-return"></a>

## 取回變更 · 變更取回規則

若新的識別字或檔案重新命名導致無法審查，請保留修改過的檔案夾。先核對收件者和復原碼。

1. **檢查編輯內容** 保留原始檔案集。請檢查名稱、大小、連結及額外檔案。

   ![1 · 檢查編輯內容](../media/veil-review-zh-Hant.png)

2. **工具 → 變更取回規則** 您可自行設定新檔案與重命名、刪除的別名以及新符號的本地名稱。絕不貼上代理程式提供的規則。

3. **儲存規則 → 檢查編輯內容** 例如，僅在 `amount` 尚未使用時，才將新的識別字 `extra` 對應到 `amount`。重新檢查差異。

   ![2–3 · 工具 → 變更取回規則](../media/veil-rules-zh-Hant.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

未知或損毀的暫時檔。請通知代理程式保留別名與字串分隔符。

名稱模糊或為新名稱。請指定別名或在回傳規則中新增名稱。

**已暫停取回** 保留您的複製檔與私人恢復碼。請查看上文原因。

<a id="review-changes"></a>

## 顯示空白字元

**檢查編輯內容 → 僅顯示變更** · 檢查編輯內容後，用列表下方的箭頭切換檔案，用程式碼上方的箭頭切換更動。

![取回變更](../media/veil-review-zh-Hant.png)

**顯示空白字元** · 檢查縮排和行尾。如果只有空白或隱藏字元變更，標記會自動顯示。

![顯示空白字元](../media/veil-whitespace-zh-Hant.png)

**查閱專案計畫…** · 例如，保留乘數的更動，略過另一區塊中無關的修改。另存完整的還原檔案。若要處理特定區塊、刪除或重新命名，請在核准前檢查計畫。重新命名會同時選取兩個路徑。

![查閱專案計畫](../media/veil-plan-zh-Hant.png)

<a id="v-apply"></a>

## 查閱專案計畫 · 還原

若要嘗試部分修正，請選取對應的程式碼區塊並檢查變更計畫。若要另存提案，請選取整個檔案。

1. **檢查編輯內容 → 單獨儲存…** 傳送到獨立資料夾需完整檔案，不得有刪除。

   ![1 · 檢查編輯內容 → 單獨儲存…](../media/veil-review-zh-Hant.png)

2. **查閱專案計畫…** 核對儲存庫、分支和提交。檢查每一處新增、取代和刪除。若同事也修改了相同的行，請停止。請先解決已標記的 Git 變更再進行寫入。

3. **我同意列出的變更 → 寫入專案** Veil 會在寫入前儲存加密備份。還原操作需要存取鑰匙圈。不會建立提交。檢查 Git 變更並執行測試。

   ![2–3 · 查閱專案計畫](../media/veil-plan-zh-Hant.png)

4. **工具 → 加密保險庫 → 備份 → 檢視撤銷** 備份資料。點選對應的儲存庫以恢復。

   ![4 · 工具 → 加密保險庫 → 備份 → 檢視撤銷](../media/veil-undo-zh-Hant.png)

**透過 Guard 寫入** 將此會話傳遞至 Guard，以寫入專案

**合併非重疊的編輯後再審核** 內容已變更。請重新預覽或檢視三路合併。

<a id="v-recovery"></a>

## 繼續工作階段 · 加密保險庫

使用已儲存的工作階段或私人復原碼。重新複製同一分支會產生其他別名。

1. **工具 → 加密保險庫 → 設定 → 自動保存詞典** 適用於新的工作空間資料夾。Veil 會對此 Mac 上的字典進行加密，並在中斷後提供恢復功能。對於 ZIP 導出，請分別儲存回傳碼。

   ![1 · 工具 → 加密保險庫 → 設定 → 自動保存詞典](../media/veil-retention-zh-Hant.png)

2. **工作階段 → 開啟** 開啟保險箱並選擇已儲存的副本。無代理將自動啟動。

3. **選擇新路徑…** 若路徑已變更，請選擇倉庫並再次複製資料夾至倉庫中。

   ![2–3 · 工作階段 → 開啟](../media/veil-library-zh-Hant.png)

4. **繼續… → 選擇副本** 選取相同檔案並提交。輸入私有代碼，並選擇包含編輯的資料夾。

   ![4 · 繼續… → 選擇副本](../media/veil-scope-zh-Hant.png)

**會話被拒絕。請檢查分支、複製與政策。** 請檢查回傳碼、分支、提交紀錄、策略及所選檔案。

**刪除紀錄** 工作空間、回傳碼及備份仍可使用。

<a id="v-vault"></a>

## 管理資料 · Veil 保險庫

儲存的詞典、備份以及本地記錄。獨立運行的 Veil 與 Guard 使用不同的加密倉庫。

1. **工具 → 管理資料… → 輸出…** 檔案包含未過期的記錄。請分別移動原始專案、代理程式資料夾與編輯內容。過期日期維持不變。顯示或複製金鑰，然後儲存至安全地點。

   ![1 · 管理資料 · Veil 保險庫](../media/veil-vault-zh-Hant.png)

2. **我已儲存金鑰 → 選擇資料夾並匯出…** 每個歸檔會使用新的金鑰。你需要它來開啟歸檔。建議將金鑰與歸檔分開儲存.

   ![2 · 我已儲存金鑰 → 選擇資料夾並匯出…](../media/veil-export-zh-Hant.png)

3. **輸入… → 選擇歸檔… → 歸檔密鑰 → 驗證歸檔** 匯入前驗證密鑰並檢視即將新增的紀錄。確認匯出成功前，請保留原本的保管庫。

4. **迴歸** 僅開放您自己的歸檔。匯入會保留專案不變，並跳過相同記錄。

   ![3–4 · 輸入… → 選擇歸檔… → 歸檔密鑰 → 驗證歸檔](../media/veil-import-zh-Hant.png)

**清除全部…** 此操作將刪除此 Veil 洞穴中的所有詞典、備份及事件。你將無法繼續這些工作階段，也無法使用這些備份還原寫入操作。共享檔案夾及獨立的 ZIP 檔案會保留。僅在確定要清空整個保管庫時輸入顯示的文字。

![清除全部…](../media/veil-clear-zh-Hant.png)

**錯誤的鑰值、損毀的檔案或不相容的歸檔格式。** 檢查對金鑰與歸檔的存取權限。恢復前請先備份。

<a id="v-diagnostics"></a>

## 健康檢查 · 報告

進行長時間任務前先檢查系統狀態。若未顯示估計值，請先檢查權杖計數器，再考慮修改遮罩政策。

1. **健康檢查** 這個保險箱檢查最多讀取一筆記錄。匯出歸檔以確認所有記錄。

   ![1 · 健康檢查](../media/veil-components-zh-Hant.png)

2. **診斷 JSON…** 僅檢視結果與數量。不包含路徑、檔案內容或金鑰。

   ![2 · 診斷 JSON…](../media/veil-details-zh-Hant.png)

3. **報告 → 報告內容** 準備副本後開啟報告，只選取需要分享的資料。簡短說明可選 TXT。

4. **格式化 · PDF / TXT** 途徑、程式碼與金鑰已排除。輸出的檔案未加密。

   ![3–4 · 健康檢查 · 報告](../media/veil-report-zh-Hant.png)

**Veil → 提供意見回饋…** 請以自然語言描述問題，避免使用命令、程式碼或標記。您的意見將送達開發者，無任何檔案或記錄會附帶。

![Veil → 提供意見回饋…](../media/veil-feedback-zh-Hant.png)

<a id="v-updates"></a>

## 應用完整性 · Veil 更新

若舊版 Veil 無法更新，請手動安裝一次最新版。先儲存字典並結束 Veil，再替換「應用程式」中的 App。重新開啟並檢查版本。

更新前請儲存字典並關閉專案。請使用與已安裝版本相符的檢查。

1. **Veil → 安全與隱私 → 本地驗證** 報告僅在本版本發布後方可取得。有效簽名並不代表隱私保障。

2. **與 GitHub 比對** GitHub 會請求版本標籤。本 Mac 上會比對校驗和。

   ![1–2 · 應用完整性](../media/veil-privacy-zh-Hant.png)

3. **檢查更新…** Veil僅在沒有開啟專案時會重新啟動。更新檢查不會將任何檔案或字典傳送至GitHub。

   ![3 · Veil → 檢查更新…](../media/veil-updates-zh-Hant.png)

校驗和不一致。請停止分享專案，並重新安裝已簽署的版本。

**離線模式** 網路檢查與回饋傳遞已暫停。您仍可本地驗證簽署。僅此應用程式會斷線。其他代理、瀏覽器、系統服務及應用程式仍可連線。

<a id="connected"></a>

## 使用 Guard 保護會話

1. 開啟相同 macOS 使用者下的兩個相容版本應用程式。將遮罩複製檔準備於來源倉庫之外。

   ![1 · Ultra · 新別名 · 權杖估算](../media/veil-ultra-zh-Hant.png)

2. 選擇 **使用 Guard 保護此會話**。等待確認，並在 Agent Pulse 中匹配會話 ID。在仰賴復原之前，請確認實際的快照狀態。

   ![2 · 使用 Guard 保護此工作階段](../media/veil-guard-zh-Hant.png)

3. 對於 [handoff](../media/veil-guard-zh-Hant.png)，請先儲存其他目前使用的詞典。選擇 **傳輸至 Guard**。接收端應用程式會重用該複製檔與別名。請再次確認您的選擇。寫入權限不會隨之傳遞。

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-zh-Hant.png)

4. 檢查 Guard 中的 proposed changes。確認路徑並備份，再批准寫入，或另存為獨立檔案。若空間不足或原始檔案已變更，請中止並重新評估。

   ![4 · 查閱專案計畫](../media/veil-plan-zh-Hant.png)

<a id="recovery"></a>

## 續接一段休息後

使用 **Health Check** 檢查 Git、本地策略、分詞器以及恢復狀態，以備長時間任務。在 **工具 → 隱私遮罩策略 → 高階隱私** 中選擇名稱的分配方式。新建準備流程會產生新的別名。重新開啟已有會話可保留其詞典。

![健康檢查](../media/veil-components-zh-Hant.png) ![繼續工作階段 · 加密保險庫](../media/veil-library-zh-Hant.png)

在 **工具 → 管理資料…** 中，匯出金鑰倉並將金鑰另行保存。匯出歸檔後請先驗證，再清除資料。若會話中斷，請重新開啟該會話的收據，並檢查提交紀錄與工作空間，再導入編輯內容。

![管理資料 · Veil 保險庫](../media/veil-vault-zh-Hant.png)

<a id="shortcuts"></a>

## 快速鍵與偏好設定

在 App 中使用這些快速鍵前，請先關閉對話框。搜尋範圍為目前的列表。

- `⌘O` · 選擇儲存庫
- `⌘K` · 找命令
- `⌘F` · 搜尋

![Veil](../media/veil-home-zh-Hant.png)

### 主題

系統 · 淺色 · 深色 · MIL

![輔助使用](../media/veil-accessibility-zh-Hant.png)

### Veil → 檢查更新…

更新前請完成執行中的工作並儲存進度。從「應用程式」重新開啟 App 並檢查版本。

![Veil → 檢查更新…](../media/veil-updates-zh-Hant.png)

### Veil → 提供意見回饋…

請提供版本、操作步驟與預期結果。傳送前移除私人路徑、金鑰與專案內容。

![Veil → 提供意見回饋…](../media/veil-feedback-zh-Hant.png)

<a id="accessibility"></a>

## 輔助使用

**主題 → 輔助使用** · 選取色覺設定或單色模式。開啟形狀並提高對比。每個 App 可獨立設定。

![輔助使用](../media/veil-accessibility-zh-Hant.png)

**調色盤**

- 紅色盲

- 綠色盲

- 藍色盲

- 單色

- 使用形狀和圖樣

- 增加對比

<a id="terminal"></a>

## Terminal 與 MCP

從提取的 Moonpost folder 中，建立 demo 分支後，執行這些本地檢查。

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

CLI 之範例使用內建規則並傳入三個檔案。圖示中的第四個匹配項目，是因為新增了名稱 `Moonpost` 所致。

使用 `"$veil" --help` 來選擇範圍、加密套件、檢視提案、報告及恢復。CLI 會維護與應用程式分離的會話記錄。基本的 MCP 佈署不會授予對任意資料夾的存取權。

在 Guard 中開啟 **設定 → 健康檢查 → 設定 MCP**，為同一個用戶端分別設定 Guard 和 Veil。重新啟動用戶端，檢查 `guard_status` 和 `veil_status`。若要進行受保護的交接，請在兩個伺服器上啟用 **有批准的保護任務**，重新啟動用戶端並檢查 `guard_preflight` 和 `veil_connected`。

![Veil · MCP](../media/veil-mcp-zh-Hant.png)

針對 Antigravity、Claude Code、Gemini CLI 或 Kiro，執行 `veil run` 會產生一次性的交遞。審批前請確認程式碼、收件人、掩碼任務及檔案內容。未回應的提示將在 120 秒後過期。若遇到意外請求，請立即中止。

![提示 → 任務或編譯訊息 → 預覽精確請求](../media/veil-draft-zh-Hant.png)

<a id="cli-reference"></a>

## CLI 參考

在「終端機」執行範例。請將大寫預留位置換成實際值，含空格的路徑請用引號括住。

請在 Moonpost 儲存庫中執行指令。使用本機分支和相對路徑。請勿分享收據、ID 或差異內容。

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| 指令 | 結果 |
| --- | --- |
| `--version` · `--help` | 檢查安裝的版本和支援的引數。 |
| `scan` | 從標準輸入掃描最多 12,000 個 UTF-8 位元組。 |
| `audit FOLDER [LOCAL_BRANCH]` | 檢查檔案夾或分支的提交。即使成功也要查看略過的項目。 |
| `branches REPO` · `files REPO BRANCH` | 列出分支及其提交，或查看檔案是否可選取。 |
| `scope REPO BRANCH ROOT FILE...` | 估算所選範圍內的相依關係。 |
| `preview REPO BRANCH FILE...` | 檢查遮罩後的內容並比較權杖數。 |
| `privacy REPO BRANCH FILE...` | 查看風險摘要。請手動檢查檔案。 |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | 將摘要儲存至新檔案。 |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | 建立工作檔案夾或未加密的 ZIP 檔案。請另行保管收據。 |
| `connected` · `run REPO BRANCH [FILE...]` | 檢查 Guard，再透過標準輸入提交任務。核准後會直接啟動 Codex。其他支援的用戶端使用單次代碼。 |
| `check REPO BRANCH RECEIPT KIND FILE...` | 本機檢查需要核准，且可能會執行專案程式碼。 |
| `undo REPO BACKUP_ID` | 先預覽復原操作。確認後會寫入變更。 |
| `sample PARENT WIDTH HEIGHT` | 產生測試檔案。 |
| `--consent diagnostics` | 經同意後顯示彙整的診斷資訊。 |
| `mcp-config` | 輸出用戶端設定。變更後重新啟動用戶端。 |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | 透過標準輸入和輸出運作的本機伺服器。按 Control-D 結束手動測試。 |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

稽核成功後會產生報告。請檢查 `flagged`, `skipped`, `truncated`, `detailsOmitted`。比較檔案夾和分支，即可找出本機變更。

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

請將選項放在指令之前。匯出後應使用相同的提交、檔案、設定和私密收據。如果計畫有變，請重新審查。切勿自動核准。

| 指令 | 結果 |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | 檢查更動或另存還原後的檔案。 |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | 閱讀計畫。只核准已核對的雜湊值。套用計畫會修改原件。 |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | 從標準輸入讀取任務。傳送至 Codex 前請先預覽。 |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | 為從標準輸入讀取的回覆還原名稱。 |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | 儲存、列出、繼續工作階段或將工作階段移交審查。撤銷後將無法復原工作階段。 |

![分支與檔案](../media/veil-scope-zh-Hant.png)

### 選項

`veil [OPTIONS] COMMAND [ARGS...]`

| 選項 | 結果 |
| --- | --- |
| `policy JSON` · `--policy JSON` | 整個工作階段都使用相同的政策。 |
| `--ultra` · `--agent NAME` | 使用短別名，或為每位接收者產生獨立副本。 |
| `--compiler` · `--stub PATH` | 要求編譯器檢查，或指定固定的相依項目替身。 |
| `--decisions JSON` | 在本機指定檔案和命名處理方式。 |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | 依路徑或從零開始的編號選取更動。只合併未重疊的修改。 |
| `--approve DIGEST` | 將核准動作與顯示的雜湊值繫結。 |
| `--codex PATH` | 受信任的本機 Codex 執行檔。 |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![遮罩處理規則](../media/veil-policy-zh-Hant.png)

### 範例 · --policy

將 JSON 檔案存放在專案外並指定其路徑。裝置政策可能施加更嚴格的限制。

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

## MCP 工具

用戶端可能轉送結果。請勿在引數中填入機密資訊。

輸出用戶端設定。變更後重新啟動用戶端。

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-zh-Hant.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| 存取權 | 結果 |
| --- | --- |
| `veil_status` | 查看存取層級和版本。 |
| `veil_scan {"text":"demo@example.invalid"}` | 掃描傳入的文字，最多 12,000 個 UTF-8 位元組。用戶端已能看到這些文字。 |

### veil_privacy

啟動時固定選取範圍。若要變更檔案選取範圍，請重新啟動伺服器。

![隱私權檢查 · 預設跳過原因](../media/veil-audit-zh-Hant.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | 結果 |
| --- | --- |
| `veil_privacy` | 查看風險摘要。請手動檢查檔案。 |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | 文字或以 Base64 編碼的 PDF。 |

### --share-masked

僅在檢查內容並設定 `"permitModel": true` 後允許讀取遮罩內容。

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![查閱並建立… → 對比 → 顯示原始檔案](../media/veil-compare-zh-Hant.png)

| MCP | 結果 |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | 列出別名，依 ID 讀取。若要繼續讀取，請將 `nextOffset` 作為 `offset` 傳入。 |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![使用 Guard 保護此工作階段](../media/veil-guard-zh-Hant.png)

| MCP | 結果 |
| --- | --- |
| `veil_connected` | 檢查與 Guard 的連線。 |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | 在三分鐘內接受移交，或從不含機密資訊的任務開始。請在本機確認。 |
| `veil_files` · `veil_read {"id":"1"}` | 列出別名，依 ID 讀取。若要繼續讀取，請將 `nextOffset` 作為 `offset` 傳入。 |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | 將完整的遮罩檔案提交至記憶體。 |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | 文字或以 Base64 編碼的 PDF。 |
| `veil_review` · `veil_end` | 送審但不套用，或捨棄待處理的更動。 |

透過 `veil_start` 或 `veil_accept` 啟動。在審查前保持同一部伺服器運作。閒置 15 分鐘後需重新確認存取權。程式意外結束會導致記憶體中的更動遺失。如果 Guard 重新啟動，請檢查快照並建立新的工作階段。

這些設定只適用於此伺服器。請另外檢查用戶端的其他檔案和 Shell 權限。

### 找不到工具時

在現有設定項目中更換引數，無需新增第二部伺服器。重新啟動用戶端並查看工具列表。更新後檢查執行檔路徑。若要中斷連線，請移除設定項目並重新啟動用戶端。

<a id="offline"></a>

## 離線模式

開啟 **Veil → 安全與隱私** 以查看 Mac 上有哪些資料會被儲存、當應用程式連線時的時間點，以及如何檢查已安裝的版本。啟用 **離線模式** 可暫停更新檢查、下載、遠端完整性驗證及反饋功能。不過您仍可驗證當地簽署。擁有對原始專案存取權限的代理程式仍可讀取該專案。

![離線模式](../media/veil-privacy-zh-Hant.png)

分別在每個應用程式中啟用。它不會隔離其他代理、瀏覽器或系統服務。若要接收更新，請關閉此功能。

<a id="cancel"></a>

## 控制正在執行的任務

- 讀取倉庫、掃描私人細節並準備副本時，會顯示當前進度、旋轉指示器以及耗時。可按取消或按 ESC 離開待審核狀態。遲到的結果無法重新開啟已關閉的面板，亦無法覆蓋較新的選擇。
- CLI 與 MCP 檢視視窗會顯示剩餘時間。Veil 在未獲批准或其 MCP 用戶端斷開連線的情況下，會在 120 秒後拒絕掩蔽情境請求。
- 停止代理後，請等待其流程完全結束，再重複使用該資料夾。啟動另一個受保護運行前，請先確認 Guard 的連線狀態。

![控制正在執行的任務](../media/veil-progress-zh-Hant.png)

<a id="release"></a>

## 版本說明

[版本說明 · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[顯示空白字元](#review-changes) · 檢查編輯內容後，用列表下方的箭頭切換檔案，用程式碼上方的箭頭切換更動。

![顯示空白字元](../media/veil-whitespace-zh-Hant.png)

[輔助使用](#accessibility) · 選取色覺設定或單色模式。開啟形狀並提高對比。每個 App 可獨立設定。

![輔助使用](../media/veil-accessibility-zh-Hant.png)

### 安裝


使用已簽署的 DMG 檔案於 Apple Silicon 與 macOS 14 或更新版本上。該應用程式亦會使用 DMG 檔案進行自動更新。ZIP 檔案則包含相同應用程式，供手動安裝使用。若要驗證磁碟映像，請將 `SHA256SUMS` 下載至相同資料夾內，並在該資料夾中執行下列指令。

![Veil → 檢查更新…](../media/veil-updates-zh-Hant.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

掃描無法 100% 保證隱私安全。分享前，請親自檢查遮罩後的程式碼與工作說明。
