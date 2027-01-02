# Veil · 0.24.2.1

[使用手册](https://suteki.github.io/veil/0.24.2.1/zh-Hans/) · [下载 Mac 版](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### 快速入门

- [概览](#overview)
- [从一次隐私检查开始](#install)
- [分享代码供审查](#cases)
- [限制与恢复](#limits)

### 示例项目

- [Moonpost · Git](#moonpost-git)
- [尝试一次可逆编辑](#moonpost)
- [比较三个提案](#compare)

### 操作指南

- [演示 · 脱敏与还原](#v-demo)
- [隐私检查 · 跳过原因](#v-audit)
- [分支与文件 · 依赖项](#v-scope)
- [脱敏策略 · 数量处理](#v-numbers)
- [新别名 · 令牌估算](#v-rotation)
- [共享前 · 隐私报告](#v-export)
- [按智能体 · 比较智能体](#v-recipients)
- [其他智能体的副本 · ZIP](#v-zip)
- [提示 · Codex CLI](#v-codex)
- [使用 Guard 保护此会话](#v-guard)
- [macOS 虚拟机 · Guard](#v-guest)
- [取回更改 · 更改取回规则](#v-return)
- [显示空白字符](#review-changes)
- [查看项目计划 · 撤销](#v-apply)
- [继续会话 · 加密保险库](#v-recovery)
- [管理数据 · Veil 保险库](#v-vault)
- [健康检查 · 报告](#v-diagnostics)
- [应用完整性 · Veil 更新](#v-updates)
- [使用 Guard 保护会话](#connected)
- [断开后继续](#recovery)

### 参考资料

- [快捷键与偏好设置](#shortcuts)
- [辅助功能](#accessibility)
- [终端和MCP](#terminal)
- [CLI 参考](#cli-reference)
- [MCP 工具](#mcp-tools)
- [离线模式](#offline)
- [控制正在运行的任务](#cancel)
- [版本说明](#release)

<a id="overview"></a>

## 概览

**Veil** 是一款 macOS 应用，可隐藏项目中的内部名称，让你只与 AI 智能体共享它需要的代码。

从单个 Git 提交中选择 Swift 或 TypeScript 文件。Veil 会在您的 Mac 上创建一个单独的副本，并将文件、函数和变量名称替换为别名。当代理返回其编辑内容时，Veil 会恢复原始名称以便您审查。您决定哪些内容会进入仓库。

Veil 独立运行。[AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/zh-Hans/) 提供会话监控、快照和回滚功能。

[GateCheck](https://github.com/Suteki/gatecheck) 以只读方式检查 macOS 安全设置、DNS 和 Git 仓库。

![选择一个文件，对其进行掩码处理，审核倍率并准备交接](../media/veil-flow-zh-Hans.gif)

*Moonpost 是一个虚构的递送服务。这些是真实的 Veil 屏幕示例。该示例使用本地文件编辑和模拟的 Guard 接收器。你可以重复操作，而无需将代码发送给任何模型。*

**自动检查无法保证 100% 的隐私安全。** 发送前请亲自检查每个文件和任务说明。有权访问原始文件夹的本地智能体仍能读取其中的内容。

<a id="install"></a>

## 从一次隐私检查开始

[下载 Mac 版 · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

如果旧版 Veil 无法更新，请手动安装一次最新版。先保存字典并退出 Veil，然后替换“应用程序”中的应用。重新打开并检查版本。

再次打开应用会返回同一 macOS 账户的活动窗口。CLI 和 MCP 可同时运行。

在运行 macOS 14 或更高版本的 Apple 芯片 Mac 上打开已签名并通过公证的 DMG。将 **Veil** 拖入“应用程序”并打开。在[主屏幕](../media/veil-home-zh-Hans.png)上，可在创建副本前单独运行 **隐私检查**。要切换语言，请打开工具栏上的地球图标菜单。

![Veil](../media/veil-home-zh-Hans.png)

- 选择一个文件夹以包含当前文件、隐藏项目以及本地编辑。选择一个本地 Git 分支以查看其已提交的文件。分支选项会排除未提交的编辑。
- 添加私有术语，如产品名称。打开一个发现项以本地审核。检查被跳过的文件，并在扫描未发现任何问题时仍进行限制。
- 导出选定部分或摘要为 PDF 或 TXT 报告。在分享前请务必阅读报告。完成检查并不表示项目是安全的。

![隐私检查](../media/veil-scan-zh-Hans.png) ![隐私检查 · 跳过原因](../media/veil-audit-zh-Hans.png)

<a id="cases"></a>

## 分享代码供审查

**最近的修改中出现了客户名称吗？** 将客户名称添加为搜索词，对文件夹运行[隐私检查](../media/veil-audit-zh-Hans.png)，然后检查分支。如果只有文件夹命中，可能是尚未提交的修改。请查看两次扫描跳过的文件。

![隐私检查 · 跳过原因](../media/veil-audit-zh-Hans.png)

**折扣公式属于机密。** 阅读[脱敏副本](../media/veil-compare-zh-Hans.png)。如果 `0.17` 仍会暴露约定的折扣率，请排除该公式。另用虚构的折扣率编写测试交给代理，并检查任务描述。

![查看并创建… → 对比 → 显示原始文件](../media/veil-compare-zh-Hans.png)

**我需要两份独立的方案。** 从同一次提交为 [Codex 和 Claude Code](../media/veil-agents-zh-Hans.png) 分别创建副本。保留每个副本对应的字典。还原名称后，对两个方案运行相同的测试再做选择。

![按智能体 · 比较智能体](../media/veil-agents-zh-Hans.png)

**代理工作期间，同事已修复该文件。** [审查修改](../media/veil-review-zh-Hans.png)并单独保存方案。与最新文件比较，只合入缺少的改动，以保留同事的修复。

![取回更改](../media/veil-review-zh-Hans.png)

<a id="limits"></a>

## 限制与恢复

- 该工作流针对某次提交中的选定 Swift 和 TypeScript 文件。Git 历史记录、无关文件以及媒体文件不会被包含在掩码复制中。绝不将字典、原始对比、本地路径或未经审核的指令随同复制内容发送出去。
- 名称可能会发生变化，而结构、数值、依赖关系和行为仍可识别。掩码代码可能无法编译。请检查恢复的代码并在本地进行测试。
- 一个被掩码的文件夹无法将进程与 Mac 的其余部分隔离开来。当隔离至关重要时，请使用独立的虚拟机，仅授予其访问已审核副本的权限。
- 丢失的字典可能导致无法恢复原始名称。

![脱敏策略](../media/veil-policy-zh-Hans.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[下载七个示例文件](../examples/moonpost.zip)

月球配送团队希望将着陆燃料储备从 5% 提高到 8%。ZIP 包含 Swift 和 TypeScript 示例代码、配置及使用保留域名的虚构联系方式，不含凭据或 Git 历史记录。

在现有仓库之外新建文件夹并解压 ZIP。确保已安装 Git，在终端中进入解压后的 `Moonpost` 文件夹并运行以下命令。示例姓名和邮箱仅用于本次提交。

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![分支与文件](../media/veil-scope-zh-Hans.png)

<a id="moonpost"></a>

## 尝试一次可逆编辑

任务是将 Moonpost 航班的油量储备从 5% 提高到 8%。代理仅需使用 `Reserve.swift`。联系方式和调度地址可以不包含在文档中。

[下载七个示例文件](../examples/moonpost.zip) 并按照 [本地 Git 配置指南](#moonpost-git) 进行操作。请在现有仓库之外的全新目录中进行操作。

1. 使用 `Moonpost` 作为自定义术语扫描 `flight/reserve`，应有七份文件中的四份被标记。

   ![1 · 隐私检查 · 跳过原因](../media/veil-audit-zh-Hans.png)

2. 打开该分支进行脱敏。[只选择 `Reserve.swift`](../media/veil-scope-zh-Hans.png)，选择 **按智能体 → Antigravity** 并启用 **Ultra**。此操作不会启动智能体。

   ![2 · 分支与文件](../media/veil-scope-zh-Hans.png)

3. 在 Veil 中[比较两个版本](../media/veil-compare-zh-Hans.png)。[脱敏副本](../media/veil-ultra-zh-Hans.png)中不应出现 `landingReserve`、`usableFuel` 和 `safetyMargin` 这些名称。乘数应保持可见。

   ![3 · 查看并创建… → 对比 → 显示原始文件](../media/veil-compare-zh-Hans.png)

4. 导出到仓库外部的新文件夹中。在导出的 Swift 文件中，使用文本编辑器将 `0.05` 更改为 `0.08`。

   ![4 · Ultra · 新别名 · 令牌估算](../media/veil-ultra-zh-Hans.png)

5. 选择 **检查编辑**。使用原始文件名阅读差异，选中 `Reserve.swift`，然后选择 **另存为…**。将保存的提案与原始文件进行对比。仓库版本号仍应显示为 `0.05`。

   ![5 · 取回更改](../media/veil-review-zh-Hans.png)

<a id="compare"></a>

## 比较三个提案

使用 **按会话** 为每次会话提供一组全新的别名。选择 **按代理** 可为每位接收者提供独立的副本和字典。确保每个提案都拥有自己的字典。在关闭会话或转移工作前，请妥善保存字典的加密副本。

![按智能体 · 比较智能体](../media/veil-agents-zh-Hans.png)

示例将 7% 分配给 Codex，9% 分配给 Claude Code，8% 分配给 Antigravity。这些是测试输入。将各提案与相同的起始提交进行对比。选择 8% 的变更，并在提交前运行项目的测试。

![取回更改](../media/veil-review-zh-Hans.png)

### Ultra 模式会减少令牌用量吗？

打开 [令牌对比](../media/veil-tokens-zh-Hans.png)。将 Ultra 与标准掩码 **以及** 原始版本进行对比。更短的别名可以降低掩码成本，但即使文件很小，其占用的令牌数仍可能超过原始文件。不同分词器和别名会导致计数有所差异。这些数值不反映服务提供商的费用或回答质量。

![新别名 · 令牌估算](../media/veil-tokens-zh-Hans.png)

<a id="v-demo"></a>

## 演示 · 脱敏与还原

用内置演示走一遍从准备到还原的完整流程，无需模型。下载版 Moonpost 项目的练习任务不同。

1. **演示 → 预览副本** `Reserve.swift`

   ![1 · Veil](../media/veil-home-zh-Hans.png) ![1 · 分支与文件](../media/veil-scope-zh-Hans.png)

2. **查看并创建… → 对比 → 创建副本** 确认预览并创建文件夹，在导出的 Swift 文件中仅将 `+` 替换为 `-`。

   ![2 · 查看并创建… → 对比 → 显示原始文件](../media/veil-compare-zh-Hans.png)

3. **检查编辑内容 → 分开保存…** 选择一个位于源文件夹和代理副本之外的可写文件夹。

   ![3 · 取回更改](../media/veil-review-zh-Hans.png)

4. **查看结果** 比较两个文件。保存的提案应只改动运算符，示例仓库里仍是 `+`。

   ![4 · 查看结果](../media/veil-saved-zh-Hans.png)

<a id="v-audit"></a>

## 隐私检查 · 跳过原因

用相同的词检查两次。如果仅在文件夹中匹配，内容可能来自 Git 忽略的文件或尚未提交的修改。

1. **工具 → 隐私检查 → 文件夹** 包含隐藏文件、本地修改以及Git忽略的文件。跳过.git元数据。

   ![1 · Veil](../media/veil-home-zh-Hans.png)

2. **Git 分支** 检查单个本地分支的末端，不切换分支。排除历史记录和本地修改。

3. **其他名称查找** 品牌、客户或内部名称，逗号分隔. `Moonpost, Skylark`。可使用最多 128 个名称，包含策略术语，每个名称最多 256 字节。

   ![2–3 · 隐私检查](../media/veil-scan-zh-Hans.png)

4. **检查 → 请先查看** 首先审查潜在的敏感信息和自定义术语的匹配项。

5. **跳过** 个别跳过项请单独审查。检查文件名和 UTF-8 文本（每个文件最多 1 MiB），查找密钥、密码、地址、本地路径、元数据和隐藏字符。最多检查 100,000 项和 256 MiB 的内容。

   ![4–5 · 隐私检查 · 跳过原因](../media/veil-audit-zh-Hans.png)

**报告 · PDF / TXT** 列表筛选条件不会限制报告范围。报告中使用代码和行号，不包含路径或文件内容。Veil 仅在内存中保留结果。

![报告 · PDF / TXT](../media/veil-audit-report-zh-Hans.png)

**清除结果** 此操作将清除结果及检查设置。文件和保存的报告将保留在磁盘上。

这项检查无法提供 100% 的保证。共享前请手动检查文件。

<a id="v-scope"></a>

## 分支与文件 · 依赖项

拖入一个 Git 文件夹或按 ⌘O。选择一个分支及来自单次提交的文件。复制内容不包含本地修改。

1. **搜索路径** · `Reserve.swift`。确认提交 ID。搜索文件不会取消先前的选择。

2. **仅所选项** 最多选择40个文件，总计1 MiB。对于复杂代码，建议减少选择数量。

   ![1–2 · 搜索路径](../media/veil-scope-zh-Hans.png)

3. **工具 → 依赖项 → 起始文件 → 查找依赖项** 先勾选候选文件，再指定起始文件并检查建议的子集。手动处理缺失的导入项。

4. **替换选择并审核** Veil 仅读取提交中选定的文件。依赖建议为近似值，请审核后运行测试。

   ![3–4 · 分支与文件 · 依赖项](../media/veil-context-zh-Hans.png)

**无文件匹配这些筛选条件** · **显示全部文件** 若无法选择某个文件，请检查扩展名和大小。空文件和超过 256 KiB 的文件会被排除。请取消选择其他文件以腾出空间。文件数量和总大小均有限制。

**重新加载分支并清除选择** 分支已更改。请刷新列表并重新选择分支。

<a id="v-numbers"></a>

## 脱敏策略 · 数量处理

预览前设置策略。如果代码包含 `0.17` 这样的保密费率，先判断代理是否需要真实数值。

1. **工具 → 脱敏策略** “标准”保留简单数字，“严格”仅保留较短的数字，“最大值”替换全部数字。还原后请重新检查计算。

   ![1 · 工具 → 脱敏策略](../media/veil-policy-zh-Hans.png)

2. **自定义 → 数量处理** 小任务可以降低文件数上限。如果能使用编译器检查，请保持开启。

   ![2 · 自定义 → 数量处理](../media/veil-numbers-zh-Hans.png)

3. **限制条款，每行一条** `Moonpost` ↵ `Skylark`.

4. **应用策略** 管理员可以设置更严格的限制。这些设置在窗口关闭前持续有效。

   ![3–4 · 限制条款，每行一条](../media/veil-terms-zh-Hans.png)

**预览副本 → 隐私报告 → 对比** 代码结构和依赖关系可能识别项目。本报告仅涵盖文件。请单独查看提示内容。

![查看并创建… → 对比 → 显示原始文件](../media/veil-compare-zh-Hans.png)

<a id="v-rotation"></a>

## 新别名 · 令牌估算

创建文件夹前试用另一组名称，比较两次结果。

1. **工具 → 脱敏策略 → 高级隐私设置 → 按会话** 每个会话都会获得一个全新的字典。传输至 Veil 或 Guard 时将保留该字典。

   ![1 · 工具 → 脱敏策略 → 高级隐私设置 → 按会话](../media/veil-policy-zh-Hans.png)

2. **Ultra · 短别名** 最常见的名称使用最短的别名。你的文件选择、缩进和隐私规则保持不变。短名在不同会话中重复的可能性更高。Veil 会检查当前会话中各代理副本之间的重名情况。

   ![2 · Ultra · 短别名](../media/veil-scope-zh-Hans.png)

3. **预览副本 → 新别名 → 比较副本** 相似的代码结构即使在所有名称更改后仍能揭示项目。

   ![3 · 预览副本 → 新别名 → 比较副本](../media/veil-ultra-zh-Hans.png)

4. **隐私报告 → 概要** 比较原件、标准副本和当前副本的词元数。即使缩短了名称，副本仍可能比原件消耗更多词元。仅文件内容。提示、回复、缓存及重复读取均不包含。不同模型可能对令牌计数方式不同。

   ![4 · 新别名 · 令牌估算](../media/veil-tokens-zh-Hans.png)

<a id="v-export"></a>

## 共享前 · 隐私报告

在本地逐一检查文件。即使改了所有函数名，导入的模块也可能暴露品牌。

1. **双向验证通过** 这表示 Veil 可以在修改前还原原件。此检查无法判断审阅者能从代码中推断出什么。

   ![1 · Ultra · 新别名 · 令牌估算](../media/veil-ultra-zh-Hans.png)

2. **查看并创建… → 对比 → 显示原始文件** 代码结构和依赖关系可能识别该项目。请分别审查复制内容和提示内容。本报告涵盖用于导出的文件。

   ![2 · 查看并创建… → 对比 → 显示原始文件](../media/veil-compare-zh-Hans.png)

3. **创建副本** 逐一检查文件，勾选确认框，再选择仓库外的空文件夹。本地智能体仍可能读取原始文件。如需隔离，请在 macOS 虚拟机中仅打开副本。

   ![3 · 创建副本](../media/veil-confirmation-zh-Hans.png)

4. **工具 → 保存字典** 还原原始名称需要字典或恢复码。请将恢复码保存在工作区文件夹之外。

   ![4 · 继续会话 · 加密保险库](../media/veil-library-zh-Hans.png)

**打开副本** 仅共享生成的文件夹。保留文件名和别名。检查编辑内容并保存字典后再关闭。

这项检查无法提供 100% 的保证。共享前请手动检查文件。

<a id="v-recipients"></a>

## 按智能体 · 比较智能体

给两位审阅者提供相同的起始版本，分别使用独立词典。选择接收者并为每人创建文件夹。

1. **工具 → 脱敏策略 → 高级隐私设置 → 按智能体** 每个代理都有其独立的别名和文件夹。切换回去以获取该代理的编辑内容。

   ![1 · 工具 → 脱敏策略 → 高级隐私设置 → 按智能体](../media/veil-policy-zh-Hans.png)

2. **Codex → Claude Code → Codex** 新副本使用相同的提交，拥有自己的名称和恢复代码。来自第一个代理的编辑将保留在当前会话中。

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-zh-Hans.png)

3. **检查编辑内容** 将修改保存到各自的副本后，为每位接收者重复检查。

   ![3 · 检查编辑内容](../media/veil-review-zh-Hans.png)

4. **工具 → 比较智能体** 每个副本的最后审查。编辑后请再次检查。

   ![4 · 按智能体 · 比较智能体](../media/veil-agents-zh-Hans.png)

**结束会话** 所有智能体的字典都将关闭。请保存每个副本的恢复码或字典。文件夹会保留在磁盘上。

<a id="v-zip"></a>

## 其他智能体的副本 · ZIP

对外审阅时从已有的工作文件夹开始。切勿将恢复码放进要发送的压缩包。

1. **工具 → 其他智能体的副本… → 智能体** 另一个代理将获得独立副本。

   ![1 · 工具 → 其他智能体的副本… → 智能体](../media/veil-zip-zh-Hans.png)

2. **格式化 → ZIP 文件不含源元数据** ZIP文件中仅包含预览文件。原始时间戳和Finder中的隐藏数据已被排除。该归档文件未加密。

3. **我已检查新副本 → 创建副本** 外部运行不会继承 Guard 保护。在 Veil 中恢复会话以启用保护。

   ![2–3 · 格式化 → ZIP 文件不含源元数据](../media/veil-format-zh-Hans.png)

4. **私密恢复码** 请单独保存此代码。仅将该副本提供给代理。要查看编辑记录，请选择相同的分支、文件和策略，然后选择“继续”。先提取 ZIP 文件。

   ![4 · 私密恢复码](../media/veil-receipt-zh-Hans.png)

**恢复… → 选择副本 → 检查编辑内容** 检查返回码、分支、提交记录、策略及所选文件。

<a id="v-codex"></a>

## 提示 · Codex CLI

要直接发起请求，请安装 Codex CLI 并使用 Codex 的专用副本。创建前检查策略。

1. **工具 → 脱敏策略 → 允许通过 Codex 的审核请求和访客网络连接 → 应用策略** Codex CLI 在此 Mac 上运行，并将任务和工作区上下文发送给服务提供商。启动前会检查命令对原始文件的访问权限。这不是虚拟机。

   ![1 · 工具 → 脱敏策略 → 允许通过 Codex 的审核请求和访客网络连接 → 应用策略](../media/veil-terms-zh-Hans.png)

2. **提示 → 任务或编译消息 → 预览精确请求** 将客户姓名换成角色，删除编译器消息中的路径，逐行核对即将发送的文本。

   ![2 · 提示 → 任务或编译消息 → 预览精确请求](../media/veil-draft-zh-Hans.png)

3. **我已检查请求和副本 → 发送到 Codex** 只有在副本和消息都可以发送到这台 Mac 之外时才批准。

   ![3 · 我已检查请求和副本 → 发送到 Codex](../media/veil-consent-zh-Hans.png)

**重写于Mac · 建议名称** 本地建议需要 Apple 设备端模型。手动粘贴和直接聊天不在 Veil 范围内。

**由于会话策略，网络请求已被禁用。** 先保存词典，再检查策略，然后准备新会话。请遵守管理员的限制。

**停止请求** 请求已停止。请检查已写入的任何更改。

<a id="v-guard"></a>

## 使用 Guard 保护此会话

在同一台 Mac 上打开 Guard，在 Veil 中创建文件夹。连接成功并不表示已有项目快照。

1. **检查连接 → 使用 Guard 保护此会话** Pulse 接收到计数器。Guard 在写入项目前会进行快照。

2. **会话统计** 在 Pulse 中核对会话 ID。批准写入前确认路径和可用空间。

   ![1–2 · 检查连接 → 使用 Guard 保护此会话](../media/veil-guard-zh-Hans.png)

3. **转移至 Guard** 只会转移当前使用的副本。其他智能体的字典将关闭。请先保存这些字典或对应的恢复码。

4. **转移会话** 字典、工作区路径和更改取回规则会转移到此 Mac 上的另一个 App。副本保留在原位置。确认后，此窗口将释放会话。应用更改前请再次检查。

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-zh-Hans.png)

**尚未确认 Guard 会话保护** 保护未确认。Codex 的请求和项目写入已暂停。

未收到确认。请在写入前检查两个窗口。

<a id="v-guest"></a>

## macOS 虚拟机 · Guard

在 Guard 的 Veil 界面启动客体系统。请使用兼容的接收者和已导出的文件夹。

1. **Guard · Veil → 工具 → macOS 虚拟机** 选择一个已准备好的干净 APFS macOS 镜像，不含个人数据。Veil 会创建克隆。未启用系统过滤。NAT 可访问本地地址。

2. **智能体 → 允许通过 NAT 提供访客网络访问** 本地任务请关闭网络。切勿在客体系统中挂载原始仓库。

3. **选择基础目录并克隆启动** 在客体系统中，将文件从 `Input` 复制到 `Export/Project`。在 `Export/Project` 中打开终端并启动代理。编辑完成后关闭客体系统。

   ![1–3 · macOS 虚拟机 · Guard](../media/veil-guest-zh-Hans.png)

4. **导入结果** 检查返回的文件，拒绝意外添加的内容。

   ![4 · 导入结果](../media/veil-review-zh-Hans.png)

<a id="v-return"></a>

## 取回更改 · 更改取回规则

若新标识符或文件重命名导致无法审阅，请保留修改过的文件夹。先核对接收者和恢复码。

1. **检查编辑内容** 保留原始文件集。请检查名称、大小、链接及附加文件。

   ![1 · 检查编辑内容](../media/veil-review-zh-Hans.png)

2. **工具 → 更改取回规则** 为新文件和重命名、删除的别名以及新符号的本地名称设置自定义路径。切勿粘贴代理提供的规则。

3. **保存规则 → 检查编辑内容** 例如，只有在 `amount` 未被占用时，才将新标识符 `extra` 映射到 `amount`。重新检查差异。

   ![2–3 · 工具 → 更改取回规则](../media/veil-rules-zh-Hans.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

未知或损坏的占位符。请通知代理保留别名和字符串分隔符。

名称模糊或为新名称。请指定别名或在返回规则中添加名称。

**已暂停取回** 保留你的副本和私有恢复代码。查看上方原因。

<a id="review-changes"></a>

## 显示空白字符

**检查编辑内容 → 仅显示更改** · 检查编辑后，使用列表下方的箭头切换文件，使用代码上方的箭头切换更改。

![取回更改](../media/veil-review-zh-Hans.png)

**显示空白字符** · 检查缩进和行尾。如果仅空白或隐藏字符发生变化，标记会自动显示。

![显示空白字符](../media/veil-whitespace-zh-Hans.png)

**查看项目计划…** · 例如，保留乘数的更改，跳过另一代码块中无关的修改。单独保存完整的还原文件。对于特定代码块、删除或重命名，请在批准前检查方案。重命名会同时选中两条路径。

![查看项目计划](../media/veil-plan-zh-Hans.png)

<a id="v-apply"></a>

## 查看项目计划 · 撤销

要试用部分修复，请选择对应的代码块并检查修改计划。要单独保存提案，请选择整个文件。

1. **检查编辑内容 → 分开保存…** 保存到单独文件夹需完整文件，不可删除内容。

   ![1 · 检查编辑内容 → 分开保存…](../media/veil-review-zh-Hans.png)

2. **查看项目计划…** 核对仓库、分支和提交。检查每一处新增、替换和删除。如果同事也改了相同的行，请停止。请先解决已暂存的Git更改再进行写入。

3. **我同意所列的变更 → 写入项目** Veil 会在写入前保存加密备份。撤销操作需要访问钥匙串。不会创建提交。检查 Git 变更并运行测试。

   ![2–3 · 查看项目计划](../media/veil-plan-zh-Hans.png)

4. **工具 → 加密保险库 → 备份 → 查看撤销** 备份。打开对应仓库以撤销操作。

   ![4 · 工具 → 加密保险库 → 备份 → 查看撤销](../media/veil-undo-zh-Hans.png)

**通过 Guard 写入** 将本次传输转至 Guard 写入项目

**合并非重叠编辑后再进行审核** 内容已变更。请刷新预览或查看三方合并。

<a id="v-recovery"></a>

## 继续会话 · 加密保险库

使用已保存的会话或私密恢复码。重新复制同一分支会生成其他别名。

1. **工具 → 加密保险库 → 设置 → 自动保存词典** 适用于新工作区文件夹。Veil 会加密该 Mac 上的字典，并在中断后提供恢复功能。导出 ZIP 文件时，请单独保存返回码。

   ![1 · 工具 → 加密保险库 → 设置 → 自动保存词典](../media/veil-retention-zh-Hans.png)

2. **会话 → 打开** 打开保险箱并选择已保存的副本。不会自动启动代理。

3. **选择新路径…** 如果路径已更改，请选择仓库并再次在保险箱中复制文件夹。

   ![2–3 · 会话 → 打开](../media/veil-library-zh-Hans.png)

4. **恢复… → 选择副本** 选择相同文件并提交。输入私有代码，并选择包含修改的文件夹。

   ![4 · 恢复… → 选择副本](../media/veil-scope-zh-Hans.png)

**会话被拒绝。请检查分支、复制和策略。** 检查返回码、分支、提交记录、策略及所选文件。

**删除记录** 工作区、返回码和备份仍可使用。

<a id="v-vault"></a>

## 管理数据 · Veil 保险库

已保存的词典、备份和本地日志。独立运行的 Veil 和 Guard 使用不同的密钥库。

1. **工具 → 管理数据… → 导出…** 该归档包含未过期的记录。请单独移动原始项目、代理文件夹和编辑内容。过期日期保持不变。显示或复制密钥，然后将其保存到安全位置。

   ![1 · 管理数据 · Veil 保险库](../media/veil-vault-zh-Hans.png)

2. **密钥已保存 → 选择文件夹并导出…** 每个归档都会生成一个新密钥。你需要它来打开归档。将密钥单独保存于归档之外.

   ![2 · 密钥已保存 → 选择文件夹并导出…](../media/veil-export-zh-Hans.png)

3. **导入… → 选择归档… → 归档密钥 → 验证归档** 导入前验证密钥并查看即将添加的记录。确认导出成功之前，请保留原来的保管库。

4. **导入** 仅打开您自己的归档文件。导入操作不会修改项目内容，且跳过重复记录。

   ![3–4 · 导入… → 选择归档… → 归档密钥 → 验证归档](../media/veil-import-zh-Hans.png)

**清除全部…** 此操作将删除该 Veil 保险库中的所有字典、备份和事件。你将无法继续这些会话，也无法使用这些备份撤销写入操作。共享文件夹和独立的 ZIP 文件将保留。仅在确定要清空整个保险库时输入所显示的词。

![清除全部…](../media/veil-clear-zh-Hans.png)

**键错误、文件损坏或不兼容的归档格式。** 检查对密钥和归档的访问权限。恢复前请先备份。

<a id="v-diagnostics"></a>

## 健康检查 · 报告

开始长时间任务前检查系统状态。若未显示估算值，请先检查令牌计数器，再考虑修改脱敏策略。

1. **健康检查** 此保险箱检查最多读取一条记录。导出归档以验证所有记录。

   ![1 · 健康检查](../media/veil-components-zh-Hans.png)

2. **诊断 JSON…** 仅检查结果和数量。不包含路径、文件内容或密钥。

   ![2 · 诊断 JSON…](../media/veil-details-zh-Hans.png)

3. **报告 → 报告内容** 准备副本后打开报告，只选取需要分享的数据。简短说明可选 TXT。

4. **格式化 · PDF / TXT** 路径、代码和密钥已被排除。导出的文件未加密。

   ![3–4 · 健康检查 · 报告](../media/veil-report-zh-Hans.png)

**Veil → 提供反馈…** 请描述问题，避免使用命令、代码或标记。您的反馈将发送给开发者，不会附带任何文件或日志。

![Veil → 提供反馈…](../media/veil-feedback-zh-Hans.png)

<a id="v-updates"></a>

## 应用完整性 · Veil 更新

如果旧版 Veil 无法更新，请手动安装一次最新版。先保存字典并退出 Veil，然后替换“应用程序”中的应用。重新打开并检查版本。

更新前保存词典并关闭项目。请使用与已安装版本对应的检查。

1. **Veil → 安全与隐私 → 本地验证** 该版本发布后才会提供报告。有效签名并不能保证隐私性。

2. **与 GitHub 对比** GitHub 请求版本标签。本 Mac 上将对比校验和。

   ![1–2 · 应用完整性](../media/veil-privacy-zh-Hans.png)

3. **检查更新…** Veil仅在未打开任何项目时重启。更新检查不会将文件或字典发送至GitHub。

   ![3 · Veil → 检查更新…](../media/veil-updates-zh-Hans.png)

校验和不一致。请停止共享项目并重新安装签名版本。

**离线模式** 网络检查和反馈传输已暂停。您仍可本地验证签名。仅本应用会断开连接。代理、浏览器、系统服务及其他应用仍可正常连接。

<a id="connected"></a>

## 使用 Guard 保护会话

1. 在相同的 macOS 用户环境下打开两个兼容版本的应用程序。在源代码仓库外部准备掩码副本。

   ![1 · Ultra · 新别名 · 令牌估算](../media/veil-ultra-zh-Hans.png)

2. 选择 **使用 Guard 保护此会话**。等待确认，并在 Agent Pulse 中匹配会话 ID。在依赖恢复之前，请检查实际的快照状态。

   ![2 · 使用 Guard 保护此会话](../media/veil-guard-zh-Hans.png)

3. 对于一次 [handoff](../media/veil-guard-zh-Hans.png)，请先保存其他活动字典。选择 **Transfer to Guard**。接收应用将重用该副本及其别名。请再次检查您的选择。写入权限不会转移。

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-zh-Hans.png)

4. 在批准写入操作前，请检查 Guard 中的变更情况。请核实路径，并在保存前进行备份。如果空间不足或原始文件已发生更改，请停止操作并重新评估。

   ![4 · 查看项目计划](../media/veil-plan-zh-Hans.png)

<a id="recovery"></a>

## 断开后继续

使用 **Health Check** 在执行长时间任务前检查 Git、本地策略、分词器和恢复情况。在 **工具 → 隐私策略 → 高级隐私** 中选择名称的分配方式。新建准备流程将生成新的别名。重新打开现有会话以保留其词典。

![健康检查](../media/veil-components-zh-Hans.png) ![继续会话 · 加密保险库](../media/veil-library-zh-Hans.png)

在 **工具 → 管理数据…** 中，导出保险箱并单独保存密钥。导出归档文件后进行验证，再清除数据。如果会话被中断，请重新打开会话凭证，并检查提交记录和工作区，再导入编辑内容。

![管理数据 · Veil 保险库](../media/veil-vault-zh-Hans.png)

<a id="shortcuts"></a>

## 快捷键与偏好设置

在应用中使用这些快捷键前，请先关闭对话框。搜索范围为当前列表。

- `⌘O` · 选择仓库
- `⌘K` · 查找命令
- `⌘F` · 搜索

![Veil](../media/veil-home-zh-Hans.png)

### 主题

系统 · 浅色 · 深色 · MIL

![辅助功能](../media/veil-accessibility-zh-Hans.png)

### Veil → 检查更新…

更新前请完成正在执行的任务并保存工作。从“应用程序”重新打开应用并检查版本。

![Veil → 检查更新…](../media/veil-updates-zh-Hans.png)

### Veil → 提供反馈…

请说明版本、操作步骤和预期结果。发送前移除私人路径、密钥和项目内容。

![Veil → 提供反馈…](../media/veil-feedback-zh-Hans.png)

<a id="accessibility"></a>

## 辅助功能

**主题 → 辅助功能** · 选择色觉配置或单色模式。开启形状并提高对比度。每个应用可独立设置。

![辅助功能](../media/veil-accessibility-zh-Hans.png)

**调色板**

- 红色盲

- 绿色盲

- 蓝色盲

- 单色

- 使用形状和图案

- 增强对比度

<a id="terminal"></a>

## 终端和MCP

从提取的 Moonpost 文件夹中，创建 demo 分支后，运行这些本地检查。

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

CLI 示例使用内置规则并匹配三个文件。截图中的第四个匹配项来自添加名称 `Moonpost`。

使用 `"$veil" --help` 可以选择作用范围、查看加密包、审核提案、提交报告以及数据恢复。命令行界面（CLI）会单独保存会话记录，与应用程序的记录分开。基本的 MCP 配置不会授予对任意文件夹的访问权限。

在 Guard 中打开 **设置 → 健康检查 → 配置 MCP**，为同一客户端分别配置 Guard 和 Veil。重启客户端，检查 `guard_status` 和 `veil_status`。要进行受保护的交接，请在两个服务器上启用 **已保护任务需审批**，重启客户端并检查 `guard_preflight` 和 `veil_connected`。

![Veil · MCP](../media/veil-mcp-zh-Hans.png)

对于 Antigravity、Claude Code、Gemini CLI 或 Kiro，执行 `veil run` 会创建一次性的交接。在批准前，请检查代码、接收方、掩码任务和文件。未响应的提示将在 120 秒后过期。可取消意外请求。

![提示 → 任务或编译消息 → 预览精确请求](../media/veil-draft-zh-Hans.png)

<a id="cli-reference"></a>

## CLI 参考

在终端中运行示例。请将大写占位符换成实际值，包含空格的路径要用引号括起来。

请在 Moonpost 仓库中运行命令。使用本地分支和相对路径。请勿分享回执、ID 或差异内容。

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| 命令 | 结果 |
| --- | --- |
| `--version` · `--help` | 检查已安装的版本和支持的参数。 |
| `scan` | 从标准输入扫描最多 12,000 个 UTF-8 字节。 |
| `audit FOLDER [LOCAL_BRANCH]` | 检查文件夹或分支提交。即使成功也要查看跳过的项目。 |
| `branches REPO` · `files REPO BRANCH` | 列出分支及其提交，或查看文件是否可选。 |
| `scope REPO BRANCH ROOT FILE...` | 估算所选范围内的依赖关系。 |
| `preview REPO BRANCH FILE...` | 检查脱敏内容并比较令牌数。 |
| `privacy REPO BRANCH FILE...` | 查看风险摘要。请手动检查文件。 |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | 将摘要保存到新文件。 |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | 创建工作文件夹或未加密的 ZIP 文件。请单独保管回执。 |
| `connected` · `run REPO BRANCH [FILE...]` | 检查 Guard，再通过标准输入提交任务。批准后会直接启动 Codex。其他受支持的客户端使用一次性代码。 |
| `check REPO BRANCH RECEIPT KIND FILE...` | 本地检查需要批准，并且可能会执行项目代码。 |
| `undo REPO BACKUP_ID` | 先预览撤销操作。确认后会写入更改。 |
| `sample PARENT WIDTH HEIGHT` | 生成测试文件。 |
| `--consent diagnostics` | 经同意后显示汇总的诊断信息。 |
| `mcp-config` | 输出客户端配置。修改后重启客户端。 |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | 通过标准输入和输出运行的本地服务器。按 Control-D 结束手动测试。 |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

审计成功后会生成报告。请检查 `flagged`, `skipped`, `truncated`, `detailsOmitted`。可对比文件夹和分支，查找本地更改。

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

请将选项放在命令之前。导出后应使用相同的提交、文件、设置和私密回执。如果计划有变，请重新审核。切勿自动批准。

| 命令 | 结果 |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | 检查更改或单独保存恢复后的文件。 |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | 阅读计划。只批准已核对的哈希值。应用计划会修改原件。 |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | 从标准输入读取任务。发送给 Codex 前请先预览。 |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | 为从标准输入读取的回复恢复原名。 |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | 保存、列出、恢复会话或将会话移交审查。撤销权限后将无法恢复会话。 |

![分支与文件](../media/veil-scope-zh-Hans.png)

### 选项

`veil [OPTIONS] COMMAND [ARGS...]`

| 选项 | 结果 |
| --- | --- |
| `policy JSON` · `--policy JSON` | 在整个会话中使用相同的策略。 |
| `--ultra` · `--agent NAME` | 使用短别名，或为每个接收方生成独立副本。 |
| `--compiler` · `--stub PATH` | 要求编译器检查，或指定固定的依赖项桩。 |
| `--decisions JSON` | 在本地指定文件和命名处理方式。 |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | 按路径或从零开始的编号选择更改。只合并互不重叠的修改。 |
| `--approve DIGEST` | 将批准操作与显示的哈希值绑定。 |
| `--codex PATH` | 受信任的本地 Codex 可执行文件。 |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![脱敏策略](../media/veil-policy-zh-Hans.png)

### 示例 · --policy

将 JSON 文件保存在项目之外，并指定其路径。设备策略可能施加更严格的限制。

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

客户端可能会转发结果。请勿在参数中填写机密信息。

输出客户端配置。修改后重启客户端。

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-zh-Hans.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| 访问权限 | 结果 |
| --- | --- |
| `veil_status` | 查看访问级别和版本。 |
| `veil_scan {"text":"demo@example.invalid"}` | 扫描传入的文本，最多 12,000 个 UTF-8 字节。客户端已能看到该文本。 |

### veil_privacy

启动时固定选择范围。更改文件选择需重启服务器。

![隐私检查 · 跳过原因](../media/veil-audit-zh-Hans.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | 结果 |
| --- | --- |
| `veil_privacy` | 查看风险摘要。请手动检查文件。 |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | 文本或以 Base64 编码的 PDF。 |

### --share-masked

仅在检查内容并设置 `"permitModel": true` 后允许读取脱敏内容。

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![查看并创建… → 对比 → 显示原始文件](../media/veil-compare-zh-Hans.png)

| MCP | 结果 |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | 列出别名，按 ID 读取。要继续读取，请将 `nextOffset` 作为 `offset` 传入。 |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![使用 Guard 保护此会话](../media/veil-guard-zh-Hans.png)

| MCP | 结果 |
| --- | --- |
| `veil_connected` | 检查与 Guard 的连接。 |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | 在三分钟内接受移交，或从不含机密信息的任务开始。请在本机确认。 |
| `veil_files` · `veil_read {"id":"1"}` | 列出别名，按 ID 读取。要继续读取，请将 `nextOffset` 作为 `offset` 传入。 |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | 将完整的脱敏文件提交到内存。 |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | 文本或以 Base64 编码的 PDF。 |
| `veil_review` · `veil_end` | 送审但不应用，或放弃待处理的更改。 |

通过 `veil_start` 或 `veil_accept` 启动。在审核之前保持同一服务器运行。闲置 15 分钟后需重新确认访问权限。进程崩溃会导致内存中的更改丢失。如果 Guard 重启，请检查快照并新建会话。

这些设置只适用于此服务器。请单独检查客户端的其他文件和 Shell 权限。

### 找不到工具时

在现有配置项中替换参数，无需添加第二台服务器。重启客户端并查看工具列表。更新后检查可执行文件路径。若要断开连接，移除该配置项并重启客户端。

<a id="offline"></a>

## 离线模式

打开 **Veil → 安全与隐私** 可查看 Mac 上保留了哪些信息、应用连接时的时机，以及如何检查已安装的版本。开启 **离线模式** 可暂停更新检查、下载、远程完整性验证和反馈功能。不过仍可验证本地签名。拥有访问原始项目权限的代理仍可读取该项目。

![离线模式](../media/veil-privacy-zh-Hans.png)

在每个应用中单独启用它。它不会隔离其他代理、浏览器或系统服务。如需接收更新，请将其关闭。

<a id="cancel"></a>

## 控制正在运行的任务

- 读取仓库、扫描私有信息并准备副本时，会显示当前步骤、加载指示器及已用时。可按取消或按 Esc 退出待审状态。延迟的结果无法重新打开已关闭的面板，也无法覆盖更新的选择。
- CLI 和 MCP 的审查窗口会显示剩余时间。Veil 在未获得批准或其 MCP 客户端断开连接后 120 秒内会拒绝掩码上下文请求。
- 停止代理后，请等待其进程完全退出再重新使用该文件夹。在启动另一个受保护运行前，请检查 Guard 的连接状态。

![控制正在运行的任务](../media/veil-progress-zh-Hans.png)

<a id="release"></a>

## 版本说明

[版本说明 · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[显示空白字符](#review-changes) · 检查编辑后，使用列表下方的箭头切换文件，使用代码上方的箭头切换更改。

![显示空白字符](../media/veil-whitespace-zh-Hans.png)

[辅助功能](#accessibility) · 选择色觉配置或单色模式。开启形状并提高对比度。每个应用可独立设置。

![辅助功能](../media/veil-accessibility-zh-Hans.png)

### 安装


使用带有数字签名的 DMG 文件在 Apple 芯片（Apple silicon）上运行 macOS 14 或更高版本。该应用还使用 DMG 文件实现自动更新。ZIP 文件中包含适用于手动安装的相同应用。要验证磁盘镜像，请将 `SHA256SUMS` 文件下载到同一文件夹中，并在此文件夹中运行以下命令。

![Veil → 检查更新…](../media/veil-updates-zh-Hans.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

扫描无法 100% 保证隐私安全。分享前，请亲自检查脱敏后的代码和任务说明。
