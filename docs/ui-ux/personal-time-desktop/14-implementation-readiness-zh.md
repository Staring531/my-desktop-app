# 实施就绪：Personal Time 桌面端

- 阶段：8 — 实施就绪与用户批准
- 日期：2026-11-27
- 状态：**已批准**（用户于 2026-11-27，DEC-091）。批准 §1 检查、§2 呈现接受，以及 §3 针对 PTD-005 的计划呈现增量。此批准**不**授权编码、`apps/` 编辑、依赖安装或部署。第 9 阶段交接：`15-handoff.md`。
- 包：DEC-087–DEC-090 下的 Soft Signal 壳新增表面。S-01–S-09 继承（DEC-087）。PRD 第 2A 节 / DEC-083–DEC-084；技术设计 DEC-085 / TD-PT-4；实施计划 DEC-086（PTD-001–PTD-010）；呈现增量 DEC-091。
- 前序关卡：第 6 阶段 `13-visual-validation.md`；第 7 阶段 `08-design-review.md` 带发现通过，UX-PTD-REV-001–006 均已解决；无产品决策。
- 英文文件为权威文本。本文件为翻译。
- 交接：`15-handoff.md`（第 9 阶段）。

## 1. 检查

| 检查 | 结果 | 状态 |
|---|---|---|
| AC-L13 | 映射到 F-D04：在桌面 cookie 罐登录后，已加载网站页上同一账户见同一日历/事件。无新桌面屏。验证计划为 PTD-008 / PTD-010。 | 通过（追溯） |
| 第 2A 节 / DEC-083 | 桌面匹配当前网站首交付；功能与页面相同；搜索/分享/团队不在本应用。宿主 = Electron 加载网站来源（TD-PT-4）。 | 通过 |
| 壳失败 DS-01 / F-D01 / I-D01 | Soft Signal 呈现已批准（DEC-089/090）。规格：`04`–`06`、`11`、`12`、令牌。措辞：网站无法打开；不是 API `result`；无业务行。 | 通过 |
| DS-02 生命周期 / F-D02 / I-D02 | 仅为行为：一窗；第二实例聚焦；macOS 激活；退出规则。无专用屏。 | 通过 |
| DS-03 跨来源 / F-D03 / I-D03 | 仅为行为：拒绝跨来源；已有页面时保持；首次加载 → DS-01。无拒绝营销屏。 | 通过 |
| AC-P01–AC-P40 | 仅在继承的网站表面上证明。本包不重设计 S-01–S-09（DEC-087）。桌面通过加载来源显示那些页。 | 通过（继承；未重设计） |
| AC-L01–AC-L12 | 本桌面应用无目的地（DEC-083）。 | 通过（范围外） |
| 技术合约 | TD-PT-4：加载 `WEBSITE_ORIGIN`（或 `http://127.0.0.1:3000`）；无页面副本；无 preload；`window.desktop` 未定义；会话 cookie 在 Electron 罐；壳失败不是 API `result`；跨来源守卫；团队路径退役。与 PTD-001–PTD-007 对齐。 | 通过 |
| 令牌 / 组件 | Soft Signal `tokens/design-tokens.json` 已批准（DEC-090）；`tokenBaselineApproved` true；PTD-C01–PTD-C03。网站 Agenda / 靛紫工作区令牌不用作壳品牌。 | 通过 |
| 状态 | 已批准矩阵：展示失败；成功/等待外框/空/警告/危险色/控件状态对 DS-01 为 N/A 并附理由。 | 通过 |
| 发现 | UX-PTD-REV-001–006 已解决；无未决产品决策。 | 通过 |
| 无障碍 | DEC-079 仍开放（无产品无障碍标准）。设计包记录标签/地标、陈述为 `<h1>`、装饰标记 `aria-hidden`、焦点不适用（无控件），以及第 6 阶段设计期对比度。非第三方认证审计。 | 通过（注明 DEC-079 开放） |
| 渲染证据（设计标本） | 第 6 阶段截图存在：关卡 1 Soft Signal、第 5 阶段高保真（窄+宽）、关卡 2 画廊；对比度与简报契合已记录。 | 通过 |
| Electron 运行时视觉证据 | `apps/desktop` 壳失败路径：**NOT RUN**，直至编码授权与桌面构建。属于编码与测试。 | NOT RUN（已跟踪） |
| 计划对齐 | 行为任务 PTD-001–PTD-010 已批准（DEC-086）。PTD-005 首次加载失败的 Soft Signal **呈现**已批准并应用（DEC-091）。 | 通过（DEC-091） |

## 2. 已接受的呈现（DEC-091）

- DS-01 Soft Signal 绘制与组件见 `05-visual-design.md`、`11-component-specifications.md`、`12-page-specifications.md` 与 `tokens/design-tokens.json`（`visualDirection`：`soft-signal`）。
- 交互 I-D01 / I-D02 / I-D03 见 `06-interaction-specifications.md`。
- 壳首次加载失败上无交互控件、恢复按钮、离线模式、捏造日历/事件或 API `result` 名。
- S-01–S-09 仍以网站为准；无桌面页重设计（DEC-087）。
- Q-02、Q-03、Q-04、DEC-038 保持开放；壳不发明产品标题。
- 范围与口味仍以 `09-visual-references.md` 为准（Soft Signal 单消息面板为已批准口味姿态；不是卡片堆）。

此接受**不是**编码授权。

## 3. 计划增量 — 已应用（DEC-091）

**目标任务：** `docs/technical/personal-time/desktop/10-implementation-plan.md` 中的 PTD-005。

**已应用的呈现指导（行为不变）：**

- 首次加载壳失败的**呈现**遵循 Soft Signal：
  - `docs/ui-ux/personal-time-desktop/05-visual-design.md`
  - `docs/ui-ux/personal-time-desktop/06-interaction-specifications.md`（I-D01）
  - `docs/ui-ux/personal-time-desktop/11-component-specifications.md`（PTD-C01–PTD-C03）
  - `docs/ui-ux/personal-time-desktop/12-page-specifications.md`（DS-01）
  - `docs/ui-ux/personal-time-desktop/tokens/design-tokens.json`
- 将 Soft Signal 令牌映射为 Electron 壳失败表面上的**普通 CSS 自定义属性**。为此**不**添加令牌编译器或新样式依赖。
- **不**将网站 Agenda 令牌或网站靛/紫工作区身份用作壳品牌。
- 措辞保持 TD：显示网站无法打开；该句不是 API `result`；不写入业务数据；不捏造日历或事件行。

**本增量不改变：** PTD-001–PTD-004、PTD-006–PTD-010 范围、API 合约、禁止网站页重设计、编码授权规则。

**处置：** 第 8 阶段批准后于 2026-11-27 写入 PTD-005（DEC-091）。仍不是编码授权。

## 4. 第 8 阶段批准之后

| 项 | 状态 |
|---|---|
| 第 9 阶段交接 | `15-handoff.md`（+zh） |
| 编码 | 仍需**单独**明确授权 |
| Electron 运行时截图 | 编码与桌面构建前为 NOT RUN |
| DEC-079 / Q-02 / Q-03 / Q-04 / DEC-038 | 保持开放 |

## 5. 关卡记录

| 项 | 结果 |
|---|---|
| 第 8 阶段就绪（§1–§2） | 已于 2026-11-27 批准（DEC-091） |
| PTD-005 Soft Signal 呈现增量（§3） | 已于 2026-11-27 批准并应用（DEC-091） |
| 编码 | **未授权** |
