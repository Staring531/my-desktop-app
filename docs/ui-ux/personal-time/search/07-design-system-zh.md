# 设计系统：搜索与用户名日历

- 阶段：9 — 交接配套
- 日期：2026-12-02
- 状态：第 8 阶段批准（DEC-108）后的设计系统总览。**不是编码授权。** 交接：`15-handoff.md`。
- 包：S-10 `/search` 与 S-11 `/u/:username`。S-01–S-09 仍用 `docs/ui-ux/personal-time/`。
- 英文文件为权威文本。本文件为翻译。

## 目的与状态

这是搜索与用户名日历的切片级设计契约，不是通用组件平台。方向 W 与 token/组件基线于 2026-12-02 批准（DEC-102、DEC-103）。同日接受高保真与交互（DEC-105）。同日批准第 8 阶段与计划呈现增量（DEC-108）。本总览不授权应用代码。

## 治理

- 视觉方向在最终 token 值之前批准。关卡 1 权威是 `previews/direction-w.html`（DEC-102）。方向 N 不是 token 或绘制来源。
- 原始、语义、组件三层 token 记在 `10-design-tokens.md` 与机器可读的 `tokens/design-tokens.json`（`tokenBaselineApproved` 为 true，DEC-103）。
- 核心组件契约记在 `11-component-specifications.md`（PTS-C01–PTS-C06）。
- 页面使用已批准的语义/组件 token 与已批准组件；偏离须有理由与处置（`05-visual-design.md` §6，`10-design-tokens.md` §7）。
- 英文文件为权威文本；中文翻译须语义对齐。
- 影响多页的变更须做影响分析并更新受影响规格。
- 范围约束与口味约束在 `09-visual-references.md` 与 `15-handoff.md` 中分列。只有范围约束约束以后的视觉重设计。

## Token 层

1. **原始：** 从方向 W 提取的调色、间距、字体、圆角、边框、海拔、动效与尺寸。
2. **语义：** 按用途的别名，如画布/表面/文字/边框/焦点/状态/操作。
3. **组件：** 工作区、字段、按钮、人物行、事件卡片别名，指向语义 token。

页面规格应引用语义或组件 token，而不是原始值。编码时映射到现有 `apps/website/app/globals.css` 自定义属性。不新增 token 编译器或样式依赖。

仅有浅色主题。没有暗色值，也没有主题偏好 token。

## 组件模式

仅 S-10 与 S-11 所需：PTS-C01 工作区页；PTS-C02 按钮；PTS-C03 文本字段（`q`、From、To）；PTS-C04 人物结果；PTS-C05 事件卡片；PTS-C06 结果与时区。已匹配处复用首期 `TextField` / `CommandButton` / `Result` / `Guarded`。不复用未改的 `CalendarForm`。

每个文本输入与选择控件映射到一个具名字段组件。选择组件同时拥有闭合控件与展开列表。

## 无障碍基线

键盘操作与逻辑焦点顺序；可见焦点；程序化标签；用文字表示公开/私密/跳过/`choice_required`/共享失败（绝不只靠颜色）；仅在 S-10 上 Search 为 `aria-current`；导轨图标为装饰。DEC-079 使产品无障碍标准保持开放。字段边框 `#d8dfeb` 在 `#ffffff` 上相对非文本 3:1 为 **1.34:1 FAIL**，由 DEC-106 跟踪。

## 校验

校验 token 引用、缺失/未定义 token、未记录的原始值、组件复用、变体/状态覆盖与跨页一致性。设计产物渲染证据在 `13-visual-validation.md`。运行时把 `apps/website` 与关卡 1 页面集对照，属于另行授权编码后的编码与测试。
