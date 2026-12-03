# 页面规格：Personal Time 桌面端

- 阶段：4 — 线框与页面规格
- 日期：2026-11-26
- 状态：**待用户审阅**（与第 5 阶段一并）。编码仍为**未授权**。
- 组件：PTD-C01–PTD-C03（`11-component-specifications.md`，DEC-090）。
- 令牌：`tokens/design-tokens.json`（DEC-090）。
- 线框：`04-wireframes.md`。视觉：`05-visual-design.md`。交互：`06-interaction-specifications.md`。
- 英文文件为权威文本。本文件为翻译。
- DEC-087：S-01–S-09 不在此规格化。

## DS-01 — 首次加载壳失败

| 字段 | 规格 |
|---|---|
| ID | DS-01 |
| 目的 | 首次加载被拒绝或失败时，显示网站无法打开 |
| 行动者 | 启动桌面应用的人 |
| 进入 | 已解析网站来源的首次加载被拒绝或失败 |
| 退出 | 留在 DS-01，直到日后存在成功的产品加载路径（此处不发明恢复 UX） |
| 构成 | PTD-C01 满窗画布；居中 PTD-C02；陈述上方可选 PTD-C03 |
| 层级 | 1）陈述 2）支持行 3）装饰标记 |
| 内容 | 陈述必需：网站无法打开。支持可复述未加载日历/事件数据，以及这是壳消息而非网站表单结果。无 API `result` 名。无产品标题（Q-03 开放）。 |
| 控件 | **无。** 无按钮、链接或字段。 |
| 键盘 / 焦点 | 无可聚焦控件。主地标可访问名称（例如「Shell failure」）。 |
| 响应 | 窗口内边距 `semantic.space.window-padding-*`；面板 `max-width` `semantic.size.message-max-width`；文本换行；居中。 |
| 状态 | 仅 Soft Signal 失败呈现（已批准矩阵）。拒绝与失败的首次加载共用。 |
| 动效 | 无（`semantic.motion.transition` = 0ms）。 |
| 追溯 | F-D01；I-D01；DEC-083；TD-PT-4；应用设计 §4；错误处理；PTD-005 |

### 令牌绑定（页面级）

| 区域 | 令牌 |
|---|---|
| 画布 | `component.shell-failure-surface.*` |
| 面板 | `component.failure-message-panel.*` |
| 标记 | `component.accent-mark.*` |

### 例外

无记录。本页不应用网站工作区靛/紫令牌。

## DS-02 — 生命周期（无页面）

仅为行为。见 `04-wireframes.md` 与 I-D02。

## DS-03 — 跨来源拒绝（无页面）

仅为行为。见 `04-wireframes.md` 与 I-D03。已有页面时保持该网站页；无壳拒绝营销页。首次加载拒绝使用 DS-01。

## 继承页面

| ID | 规格权威 |
|---|---|
| S-01–S-09 | `docs/ui-ux/personal-time/12-page-specifications.md` 与运行中的网站 |

## 追溯摘要

| 要求 / 合约 | 流程 | 屏幕 | 组件 / 交互 |
|---|---|---|---|
| TD-PT-4 壳失败 | F-D01 | DS-01 | PTD-C01–C03 / I-D01 |
| TD-PT-4 生命周期 | F-D02 | DS-02 行为 | I-D02 |
| TD-PT-4 跨来源 | F-D03 | DS-03 行为或 DS-01 | I-D03 |
| DEC-083 页面对等 | 宿主加载 | S-01–S-09 继承 | 网站规格 |
| AC-L13 | F-D04 | 无新页面 | 登录后已加载网站 |
