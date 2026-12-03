# 视觉校验：搜索与用户名日历

- 阶段：6 — 设计系统与视觉校验
- 日期：2026-12-02
- 状态：**本切片第 6 阶段记录已完成。** 下方记录了设计产物检查、浏览器渲染证据、对比度测量与简报契合度。这不是独立审阅（第 7 阶段），不是把 `apps/website` 与页面集对照，也不授权编码。
- 包范围：S-10 `/search` 与 S-11 `/u/:username`（主人与访客）。S-01–S-09 为继承，**不**在此重验。
- 权威：关卡 1 方向 W（DEC-102）；关卡 2 token / 状态矩阵 / PTS-C01–PTS-C06（DEC-103）；第 4 阶段（DEC-104）；第 5 阶段（DEC-105）。
- 英文文件为权威文本。本文件为翻译。
- 截图：`previews/screenshots/`。

## 1. 设计产物检查

| 检查 | 结果 | 证据 | 状态 |
|---|---|---|---|
| 令牌文件 | 已登录工作区基线已批准；别名可解析；未使用方向 N | `tokens/design-tokens.json`：`meta.status` APPROVED，`visualDirection` signed-workspace，`tokenBaselineApproved` true | PASS |
| 关卡 1 页与高保真 | 同一导轨、画布、紫色操作、白卡片；高保真用已批准 JSON（导轨 256px） | `direction-w.html` 与 `hifi-s10-s11.html` 截图 | PASS |
| 组件 | 仅 PTS-C01–PTS-C06；标本中无 `CalendarForm` | 组件规格；`previews/*.html` | PASS |
| 线框 / 页面 / 交互 | 与第 4 阶段一致；I-S01–I-S08 不增加业务规则；Q-S-03 仍开放 | 第 4–5 阶段文档 | PASS |
| 状态矩阵 | 空、等待、访客、空范围、主人、`not_found`、`logged_out` 已绘；`choice_required` 在画廊截到 | `10-design-tokens.md` §6 | PASS |
| 可追溯性 | F-S01–F-S05 / S-10 / S-11 / I-S01–I-S08 / PTS-C* / 相关 AC | 第 0–5 阶段文档 | PASS |
| 任意值 | 产品绘制用已批准语义值；预览条为标本装饰 | hi-fi `:root` 映射 DEC-103 | PASS，并记录标本例外 |
| 方向 N | 不是 token 或绘制来源 | `09-visual-references.md` | PASS |
| 窗口行为 | 低于 820px 导轨折成顶行 | 390×844 截图 | PASS |
| `CalendarForm` | 标本不含该表单 | 技术设计第 6 节 | PASS |

## 2. 渲染证据

渲染器：Cursor 浏览器工具对 `previews/` 本地静态服务（HTTP）的 Chromium。不是 `apps/website`。仓库未安装新的截图依赖包。视口：`Emulation.setDeviceMetricsOverride`，DPR 1。

主路径 S-10 hits 与 S-11 访客在 1280×800 与 390×844 各有一张。其余状态、关卡 1、画廊在 1280×800。其余状态的窄视口：**NOT RUN**。`apps/website` 运行时截图：**NOT RUN**。

文件清单与说明见英文 `13-visual-validation.md` §2。产品帧使用证据模式（`?evidence=1`）隐藏预览条。主人 `choice_required` 已单独入画。主人 skipped 仍在 HTML、未入 800px 帧。其余状态窄视口：**NOT RUN**。字段边框 FAIL 由 DEC-106 跟踪。

## 3. 对比度测量

方法：sRGB 相对亮度，WCAG 2.x 公式，取已批准原始值。不是第三方认证审计。DEC-079 仍开放产品无障碍标准；下表仅对照常见 WCAG AA 参考阈值。

正文与导轨文字对比均 ≥ 4.5:1（PASS）。焦点环相对画布 / 表面 ≥ 3:1（PASS）。字段边框 `#d8dfeb` 在 `#ffffff` 上为 **1.34:1**，对照非文本控件 3:1（1.4.11）为 **FAIL**。DEC-106 保持该继承值，不得记为 PASS。

完整配对表见英文文件 §3。

## 4. 简报契合度（依据截图）

对照 `09-visual-references.md` §2（DEC-101）。有组织、能干、冷静、直接、专注：PASS。反目标（普通文档、通讯录、营销主视觉、第二套产品、他牌品牌、命令面板、邮箱/分享/团队）：PASS。

## 5. 限制

- 预览条不是产品 UI。产品帧用证据模式隐藏预览条。主人 `choice_required` 已入画。主人 skipped 仍在 HTML、未入 800px 帧。其余状态窄视口：**NOT RUN**。
- Stage 6 为标本补了 `[hidden]` 与 `display: grid` 的覆盖修复，以便截取 `logged_out`。
- 画廊未就绪 Submit choice 为安静面；空地点省略地点行；空范围句不是注销说明。
- Q-S-03 仍开放。字段边框 FAIL 由 DEC-106 跟踪。
- 独立 UI/UX 审阅：**已运行** — 见 `08-design-review.md`。实质再审：001–010 已关闭；013 已应用于本节；014 已由 DEC-107 确认（标本专用并已重截）。

## 6. 处置

搜索切片第 6 阶段设计校验完成。第 7 阶段独立审阅与实质再审已运行。编码仍 **未授权**。第 8 阶段已批准（DEC-108）。Search 导航计划增量已写入计划。第 9 阶段交接为 `15-handoff.md`。实现须另行明确的编码授权。
