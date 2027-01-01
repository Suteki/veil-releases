# Veil

[![版本 0.23.1.1](badges/zh-Hans/release.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![Swift 测试 139 项通过](badges/zh-Hans/swift.svg)](#安全与透明度) [![已跳过 5](badges/zh-Hans/skips.svg)](#安全与透明度) [![安全与隐私 8/8](badges/zh-Hans/checks.svg)](#安全与透明度) [![macOS 已公证](badges/zh-Hans/apple.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![报告 已签名](badges/zh-Hans/reports.svg)](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip)

[开发者检查与版本历史](#安全与透明度)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · **简体中文** · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · [Türkçe](README.tr.md) · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[使用手册](https://suteki.github.io/veil-releases/0.23.1.1/zh-Hans/)** · [下载 Mac 版](https://github.com/Suteki/veil-releases/releases) · [发行说明 · 0.23.1.1](NOTES.zh-Hans.md)

**Veil** 是一款 macOS 应用，可隐藏项目中的内部名称，让你只与 AI 智能体共享它需要的代码。

从单个 Git 提交中选择 Swift 或 TypeScript 文件。Veil 会在您的 Mac 上创建一个单独的副本，并将文件、函数和变量名称替换为别名。当代理返回其编辑内容时，Veil 会恢复原始名称以便您审查。您决定哪些内容会进入仓库。

Veil 独立运行。[AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) 提供会话监控、快照和回滚功能。

![选择一个文件，对其进行掩码处理，审核倍率并准备交接](media/veil-flow-zh-Hans.gif)

*Moonpost 是一个虚构的递送服务。这些是真实的 Veil 屏幕示例。该示例使用本地文件编辑和模拟的 Guard 接收器。你可以重复操作，而无需将代码发送给任何模型。*

**自动检查无法保证 100% 的隐私安全。** 发送前请亲自检查每个文件和任务说明。有权访问原始文件夹的本地智能体仍能读取其中的内容。

## 从一次隐私检查开始

在运行 macOS 14 或更高版本的 Apple 芯片 Mac 上打开已签名并通过公证的 DMG。将 **Veil** 拖入“应用程序”并打开。在[主屏幕](media/veil-home-zh-Hans.png)上，可在创建副本前单独运行 **隐私检查**。要切换语言，请打开工具栏上的地球图标菜单。

- 选择一个文件夹以包含当前文件、隐藏项目以及本地编辑。选择一个本地 Git 分支以查看其已提交的文件。分支选项会排除未提交的编辑。
- 添加私有术语，如产品名称。打开一个发现项以本地审核。检查被跳过的文件，并在扫描未发现任何问题时仍进行限制。
- 导出选定部分或摘要为 PDF 或 TXT 报告。在分享前请务必阅读报告。完成检查并不表示项目是安全的。

![添加 Moonpost 后标记了四个文件](media/veil-audit-zh-Hans.png)

## 离线模式

打开 **Veil → 安全与隐私** 可查看 Mac 上保留了哪些信息、应用连接时的时机，以及如何检查已安装的版本。开启 **离线模式** 可暂停更新检查、下载、远程完整性验证和反馈功能。不过仍可验证本地签名。拥有访问原始项目权限的代理仍可读取该项目。

在每个应用中单独启用它。它不会隔离其他代理、浏览器或系统服务。如需接收更新，请将其关闭。

## 安全与透明度

开发者运行 Swift 测试并单独列出跳过的测试数量。八项检查涵盖 Swift 代码分析、源文件和 Git 历史中的敏感凭据、依赖项的已知漏洞、敏感调用的变化、隐私清单、隔离环境中的 CLI 和 MCP 行为，以及 Apple 签名和公证。

开发者检查仅涵盖列出的构建版本和场景。检查未分析加密流量的内容，也无法排除其他流程中发生数据传输的可能性。这些结果不代表独立认证。

| 版本 | 构建号 | Swift 测试 · 项通过 | 已跳过 | 安全与隐私 | 报告 |
|---|---:|---:|---:|---:|---|
| [0.23.1.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) | 42 | 139 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/Audit-Summary-0.23.1.1.pdf) |
| [0.23.0.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.0.1) | 38 | 133 | 4 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/veil-privacy-0.23.0.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/Audit-Summary-0.23.0.1.pdf) |
| [0.22.1](https://github.com/Suteki/veil-releases/releases/tag/v0.22.1) | 36 | · | · | · | 未发布报告 |

PDF 汇总了两款应用的结果。ZIP 包含此应用的已签名报告。

0.23.0.1 的 Swift 测试数量来自最终测试日志。PDF 汇总了两款应用的结果。ZIP 包含八项检查的已签名报告。

### 验证安装程序

下载 DMG 文件并从同一版本中获取 `veil-privacy-0.23.1.1.zip`。将 ZIP 文件解压到 DMG 文件旁边。该文件夹包含已签名的 PDF 和 JSON 报告、软件清单以及一个独立的验证工具。通过其他可信渠道确认公钥指纹。在终端中打开包含 `verify.py` 的文件夹，并使用 Python 3.10 或更高版本运行以下命令。

```sh
python3 -B verify.py ../Veil-0.23.1.1-macOS-arm64.dmg . --trusted-key-sha256 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5
```

## 尝试一次可逆编辑

任务是将 Moonpost 航班的油量储备从 5% 提高到 8%。代理仅需使用 `Reserve.swift`。联系方式和调度地址可以不包含在文档中。

[下载七个示例文件](examples/moonpost.zip) 并按照 [本地 Git 配置指南](examples/README.md#简体中文) 进行操作。请在现有仓库之外的全新目录中进行操作。

1. 使用 `Moonpost` 作为自定义术语扫描 `flight/reserve`，应有七份文件中的四份被标记。
2. 打开该分支进行脱敏。[只选择 `Reserve.swift`](media/veil-scope-zh-Hans.png)，选择 **按智能体 → Antigravity** 并启用 **Ultra**。此操作不会启动智能体。
3. 在 Veil 中[比较两个版本](media/veil-compare-zh-Hans.png)。[脱敏副本](media/veil-ultra-zh-Hans.png)中不应出现 `landingReserve`、`usableFuel` 和 `safetyMargin` 这些名称。乘数应保持可见。
4. 导出到仓库外部的新文件夹中。在导出的 Swift 文件中，使用文本编辑器将 `0.05` 更改为 `0.08`。
5. 选择 **检查编辑**。使用原始文件名阅读差异，选中 `Reserve.swift`，然后选择 **另存为…**。将保存的提案与原始文件进行对比。仓库版本号仍应显示为 `0.05`。

![审查提议的变更，恢复函数名称](media/veil-review-zh-Hans.png)

## 比较三个提案

使用 **按会话** 为每次会话提供一组全新的别名。选择 **按代理** 可为每位接收者提供独立的副本和字典。确保每个提案都拥有自己的字典。在关闭会话或转移工作前，请妥善保存字典的加密副本。

![为 Codex、Claude Code 和 Antigravity 分别提供独立副本](media/veil-agents-zh-Hans.png)

示例将 7% 分配给 Codex，9% 分配给 Claude Code，8% 分配给 Antigravity。这些是测试输入。将各提案与相同的起始提交进行对比。选择 8% 的变更，并在提交前运行项目的测试。

### Ultra 模式会减少令牌用量吗？

打开 [令牌对比](media/veil-tokens-zh-Hans.png)。将 Ultra 与标准掩码 **以及** 原始版本进行对比。更短的别名可以降低掩码成本，但即使文件很小，其占用的令牌数仍可能超过原始文件。不同分词器和别名会导致计数有所差异。这些数值不反映服务提供商的费用或回答质量。

## 使用 Guard 保护会话

1. 在相同的 macOS 用户环境下打开两个兼容版本的应用程序。在源代码仓库外部准备掩码副本。
2. 选择 **使用 Guard 保护此会话**。等待确认，并在 Agent Pulse 中匹配会话 ID。在依赖恢复之前，请检查实际的快照状态。
3. 对于一次 [handoff](media/veil-guard-zh-Hans.png)，请先保存其他活动字典。选择 **Transfer to Guard**。接收应用将重用该副本及其别名。请再次检查您的选择。写入权限不会转移。
4. 在批准写入操作前，请检查 Guard 中的变更情况。请核实路径，并在保存前进行备份。如果空间不足或原始文件已发生更改，请停止操作并重新评估。

## 终端和MCP

从提取的 Moonpost 文件夹中，创建 demo 分支后，运行这些本地检查。

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

CLI 示例使用内置规则并匹配三个文件。截图中的第四个匹配项来自添加名称 `Moonpost`。

使用 `"$veil" --help` 可以选择作用范围、查看加密包、审核提案、提交报告以及数据恢复。命令行界面（CLI）会单独保存会话记录，与应用程序的记录分开。基本的 MCP 配置不会授予对任意文件夹的访问权限。

对于受保护的任务，通过 **Guard 的健康检查 → 配置 MCP** 连接客户端，重启客户端并检查 `guard_preflight` 和 `veil_connected`。工作流模式支持本地审批窗口。对于 Antigravity、Claude Code、Gemini CLI 或 Kiro，执行 `veil run` 会创建一次性的交接。在批准前，请检查代码、接收方、掩码任务和文件。未响应的提示将在 120 秒后过期。可取消意外请求。

## 断开后继续

使用 **Health Check** 在执行长时间任务前检查 Git、本地策略、分词器和恢复情况。在 **工具 → 隐私策略 → 高级隐私** 中选择名称的分配方式。新建准备流程将生成新的别名。重新打开现有会话以保留其词典。

在 **工具 → 管理数据…** 中，导出保险箱并单独保存密钥。导出归档文件后进行验证，再清除数据。如果会话被中断，请重新打开会话凭证，并检查提交记录和工作区，再导入编辑内容。

## 限制与恢复

- 该工作流针对某次提交中的选定 Swift 和 TypeScript 文件。Git 历史记录、无关文件以及媒体文件不会被包含在掩码复制中。绝不将字典、原始对比、本地路径或未经审核的指令随同复制内容发送出去。
- 名称可能会发生变化，而结构、数值、依赖关系和行为仍可识别。掩码代码可能无法编译。请检查恢复的代码并在本地进行测试。
- 一个被掩码的文件夹无法将进程与 Mac 的其余部分隔离开来。当隔离至关重要时，请使用独立的虚拟机，仅授予其访问已审核副本的权限。
- 丢失的字典可能导致无法恢复原始名称。
