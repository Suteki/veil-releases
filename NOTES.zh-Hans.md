# Veil 0.25.1

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · **简体中文** · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · [Türkçe](NOTES.tr.md) · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[使用手册](https://suteki.github.io/veil/0.25.1/zh-Hans/)** · [README](README.zh-Hans.md)

Veil 为选定的 Swift 和 TypeScript 文件从一个 Git 提交中准备一份副本。向代理提供掩码版本，然后使用原始文件名恢复，审查其修改内容。

## 0.25.1 更新内容

- **隐私检查 → 项目排除项 → 使用 .gitignore 规则** · 规则也适用于子文件夹和 Git 已跟踪的文件。取消勾选即可同时检查这些文件。
- CLI · `veil --no-gitignore audit ./`

如果旧版找不到此次更新，请保存词典并退出 Veil。下载此版本的 DMG，替换“应用程序”中的 Veil 并重新打开。以后可使用应用内更新功能。

## 安全与隐私检查

**测试** · 182 项通过 · 5 已跳过

**安全与隐私** · 8/8 · `veil-privacy-0.25.1.zip`

## 选择要分享的内容

- 扫描文件夹或本地分支以查找敏感信息。添加项目条款，并导出 PDF 或 TXT 报告。
- 仅选择任务所需的文件。每次会话生成新鲜的别名，或为每个代理维护独立的字典。将 Ultra 令牌估算结果与原始掩码和标准掩码进行对比。
- 检查传出的任务和代码。在决定提交之前，先在本地审查所提议的变更并将其单独保存。
- 单独使用 Veil，或连接 AI Integrity Guard 实现快照与回滚功能。

## 控制正在运行的任务

- 读取仓库、扫描私有信息并准备副本时，会显示当前步骤、加载指示器及已用时。可按取消或按 Esc 退出待审状态。延迟的结果无法重新打开已关闭的面板，也无法覆盖更新的选择。
- CLI 和 MCP 的审查窗口会显示剩余时间。Veil 在未获得批准或其 MCP 客户端断开连接后 120 秒内会拒绝掩码上下文请求。
- 停止代理后，请等待其进程完全退出再重新使用该文件夹。在启动另一个受保护运行前，请检查 Guard 的连接状态。

## 试试看

使用 [七份 Moonpost 文件](examples/moonpost.zip) 对分支进行审计，屏蔽一个计算过程，并对比三个提案。该指南说明了如何保持字典不变、转移会话以及保存提案而无需修改源代码。

## 语言

界面、警告、报告、指南以及 Moonpost 演示内容均提供 15 种语言支持。您可使用页面顶部的链接切换语言。

## 安装

使用带有数字签名的 DMG 文件在 Apple 芯片（Apple silicon）上运行 macOS 14 或更高版本。该应用还使用 DMG 文件实现自动更新。ZIP 文件中包含适用于手动安装的相同应用。要验证磁盘镜像，请将 `SHA256SUMS` 文件下载到同一文件夹中，并在此文件夹中运行以下命令。

```sh
grep '  Veil-0.25.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

扫描无法 100% 保证隐私安全。分享前，请亲自检查脱敏后的代码和任务说明。
