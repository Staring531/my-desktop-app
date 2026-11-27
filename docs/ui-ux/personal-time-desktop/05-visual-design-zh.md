# 视觉设计：Personal Time 桌面端

- 阶段：5 — 高保真视觉设计与交互规格
- 日期：2026-11-26
- 状态：**待用户审阅**（与第 4 阶段一并）。DS-01 的 Soft Signal 绘制使用**已批准**令牌（DEC-090）。编码仍为**未授权**。
- 关卡 1 权威：Soft Signal（`previews/direction-b-ds01.html`，DEC-089）。
- 令牌源：`tokens/design-tokens.json`（`tokenBaselineApproved: true`）。
- 可打开高保真标本：`previews/ds01-hifi.html`（与令牌对齐）。关卡 1 页仍为历史权威；高保真标本匹配已批准 JSON。
- 英文文件为权威文本。本文件为翻译。
- 不重设计 S-01–S-09（DEC-087）。网站靛/紫工作区身份不作为壳品牌。
- 第 6 阶段渲染截图 / 实测对比度：**此处不宣称通过** — 未经工具授权时可为 NOT RUN。

## 1. 设计方向（已批准）

Soft Signal：当代冷中性壳打断。氛围画布、一块柔和描边消息面板、更强陈述层级、可选几何点缀标记。符合已确认简报：安静、直接、诚实、克制、稳妥。

## 2. DS-01 绘制规则

| 角色 | 已批准令牌 / 值 |
|---|---|
| 画布 | 径向渐变 `semantic.color.canvas-start`（`#e8eef4`）→ `semantic.color.canvas-end`（`#f5f6f8`） |
| 消息面板 | `semantic.color.surface-message`，边框 `semantic.color.border-message`，圆角 10px，内嵌海拔 |
| 陈述 | `semantic.color.failure-statement`，1.35rem / 1.35 / 字重 650 / 字距 −0.02em |
| 支持 | `semantic.color.failure-support`，0.95rem / 1.5 / 字重 400 |
| 点缀标记 | `semantic.color.accent-mark`，28×3 px，圆角 2px |
| 字体族 | `semantic.font.family`（系统 UI 无衬线） |
| 动效 | 无 |

## 3. 构成

遵循 `12-page-specifications.md` 与 PTD-C01–PTD-C03。在窗口中居中 PTD-C02。无卡片堆、无导航轨、无统计、无超出 Soft Signal 氛围的营销闪屏意象。

## 4. 状态（已批准矩阵）

DS-01 仅绘制 Soft Signal 失败呈现。成功、等待外框、空、警告、危险色相、禁用、悬停、可见焦点、选中对本表面不适用。

## 5. 无障碍绘制

- 陈述与支持为文本；颜色不是唯一线索。
- 点缀标记为装饰（`aria-hidden`）。
- 壳失败主地标可访问名称。
- 不绘制焦点环（无控件）。对比度测量属于第 6 阶段。

## 6. 未触及的开放问题

Q-02、Q-03、Q-04、DEC-038 保持开放。不绘制产品标题锁区。

## 7. 标本

| 文件 | 角色 |
|---|---|
| `previews/ds01-hifi.html` | 第 5 阶段与令牌对齐的高保真 DS-01 |
| `previews/direction-b-ds01.html` | 关卡 1 Soft Signal 权威（DEC-089）；保持与已批准令牌对齐 |
| `previews/gate2-component-gallery.html` | 已批准关卡 2 组件标本（DEC-090） |
