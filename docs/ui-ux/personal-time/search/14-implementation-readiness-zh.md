# 实施就绪：搜索与用户名日历

- 阶段：8 — 实施就绪与用户批准
- 日期：2026-12-02
- 状态：**已批准**（用户于 2026-12-02，DEC-108）。批准 §1 检查、§2 呈现接受，以及 §3 针对 PTS-006–PTS-009 的计划呈现增量。此批准**不**授权编码、`apps/` 编辑、依赖安装或部署。第 9 阶段交接：`15-handoff.md`。
- 包：S-10 `/search` 与 S-11 `/u/:username`（DEC-094–DEC-108）。S-01–S-09 继承，不重设计。方向 W / 关卡 2 token（DEC-102、DEC-103）。字段边框 DEC-106。无匹配说明 DEC-107。
- 计划：`docs/technical/personal-time/search/10-implementation-plan.md` 已批准（DEC-099）。§3 增量已于 2026-12-02 写入（DEC-108）。
- 前序：第 6 阶段 `13-visual-validation.md`；第 7 阶段 `08-design-review.md`。001–010、013、014 已关闭。011 已由本增量关闭。012 仍为可选。
- 英文文件为权威文本。本文件为翻译。
- 交接：`15-handoff.md`（第 9 阶段）。设计系统总览：`07-design-system.md`。

## 1. 检查

| 检查 | 结果 | 状态 |
|---|---|---|
| AC-L01 | F-S01 / S-10 / I-S01 / I-S08。不修剪 `q`；结果无邮箱。计划 PTS-001、006、010。 | 通过（追溯） |
| AC-L02 | F-S05：空列表 / `not_found` / `logged_out`。无注销说明。计划 PTS-004、006、007、010。 | 通过（追溯） |
| AC-L03 | F-S04 / 访客 S-11 / I-S04。公开字段 + 时区标签；私密隐藏；无客户端 overlap。计划 PTS-003、007、010。 | 通过（追溯） |
| AC-L12 | `Sam` vs ` Sam`；空地点省略地点行；时区标签；登出旧链接。计划 PTS-001、003、006、007、010。 | 通过（追溯） |
| AC-L14 | 主人 S-11 / I-S03、I-S06、I-S07。不调用 `GET /api/calendar`。计划 PTS-002、008、010。 | 通过（追溯） |
| AC-L15 | 访客只读；chrome New event 仍打开会话主人的创建页（DEC-100）。计划 PTS-003、004、007、010。 | 通过（追溯） |
| AC-P03 | 继承 S-07 / `GET /api/calendar` 仍仅主人。 | 通过（继承；未重设计） |
| AC-L04–AC-L11、AC-L13 | 分享、团队、桌面搜索。本切片无目的地。 | 通过（范围外） |
| 技术契约 | TD-PT-S1–S5；不复用未改的 `CalendarForm`。 | 通过 |
| Token / 组件 | DEC-103 已批准；PTS-C01–PTS-C06。编码时映射现有 `globals.css`。 | 通过 |
| 状态矩阵 | `10-design-tokens.md` §6。 | 通过 |
| Findings | 001–010、013、014 已关闭。011 已由 §3 增量关闭（DEC-108）。012 可选、不阻塞。 | 通过（已跟踪） |
| 无障碍 | DEC-079 仍开放。字段边框 FAIL 由 DEC-106 跟踪，不得记为 PASS。 | 通过（已注明） |
| 设计标本渲染证据 | 第 6 阶段截图、对比度、简报契合度已记录。 | 通过 |
| 其余状态窄视口 | **NOT RUN**（已跟踪） | NOT RUN |
| `apps/website` 运行时截图 | **NOT RUN**，属编码与测试 | NOT RUN |
| 计划对齐 | chrome Search、PTS-009 共享导航例外、视觉系统指针已写入 PTS-006–PTS-009（DEC-108）。Q-S-03 仍开放。 | 通过（DEC-108） |

完整配对与证据见英文 `14-implementation-readiness.md`。

## 2. 已接受的呈现（DEC-108）

已登录导轨：Calendar、**Search**、New event、Account（PTS-C01，DEC-100）。Search 仅在 S-10 为当前项。S-11 不在导轨。不修剪 `q`、无邮箱、不复用未改的 `CalendarForm`、S-11 不调用 `GET /api/calendar`。无匹配无「q as entered」产品句（DEC-107）。字段边框保持继承值（DEC-106）。Q-S-03 仍开放。此接受**不是**编码授权。

## 3. 计划增量 — 已应用（DEC-108）

已于 2026-12-02 写入 `docs/technical/personal-time/search/10-implementation-plan.md` 的 PTS-006–PTS-009（DEC-108）。关闭 UX-PTS-REV-011。不改 API 契约、PTS-001–PTS-005、PTS-010 或编码授权。

### 3.1 PTS-006 — 已登录 chrome 含 Search

已登录工作区 chrome 增加指向 `/search` 的第四个主导航项（放大镜描边图标 + 文案 Search）。仅 S-10 上 Search 为 `aria-current`。S-11 不是持久导航项。New event 仍打开会话主人的 `/events/new`（DEC-100）。

### 3.2 PTS-007 / PTS-008 — `/u/:username` 使用同一 chrome

主人与访客页使用与 PTS-006 相同的已登录 chrome。Search 在场且非当前。拉取契约不变。

### 3.3 PTS-009 — 首期页面 vs 共享 Search 导航

- 首期**页面正文与表单**不得自带搜索字段、搜索结果、分享、团队或他人日历操作。
- **允许**本切片落地后，共享已登录工作区 chrome（`Page` / 主导航）包含 `/search`，以便日历、新事件、账户显示 Search 导航项。
- 未登录首期页仍不得显示 Search。
- 任何地方仍禁止分享与团队控件。
- 不删除首期禁令，只按上面收窄，使套件在存在 `/search` 与 `/u/:username` 时能通过。

### 3.4 PTS-006–PTS-009 — 视觉系统指针

网站任务遵循 `docs/ui-ux/personal-time/search/`（高保真、I-S01–I-S08、PTS-C01–PTS-C06、页面规格、token JSON）。映射到现有 `globals.css` 自定义属性。不新增 token 编译器。不复用未改的 `CalendarForm`。不使用方向 N。不把桌面或历史 Agenda token JSON 当作本切片来源。本切片不重绘 S-01–S-09。Q-S-03 仍开放。无匹配不画「q as entered」句（DEC-107）。字段边框保持继承值（DEC-106）。

**处置：** 2026-12-02 已写入计划（DEC-108）。仍不是编码授权。

## 4. 第 8 阶段批准之后

| 项 | 状态 |
|---|---|
| 把 §3 写入实施计划 | 已于 2026-12-02 应用（DEC-108） |
| 第 9 阶段交接 | `15-handoff.md`（+zh）；`07-design-system.md`（+zh） |
| 编码 | 仍须**另行**明确授权 |
| 运行时截图 | 编码前 NOT RUN |
| Q-S-03 / DEC-023 / DEC-038 / DEC-079 | 仍开放 |

## 5. 关卡记录

| 项 | 结果 |
|---|---|
| 第 8 阶段就绪（§1–§2） | 已于 2026-12-02 批准（DEC-108） |
| 计划增量（§3） | 已于 2026-12-02 批准并应用（DEC-108） |
| 编码 | 未授权 |
