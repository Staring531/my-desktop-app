# UI/UX 交接：搜索与用户名日历

- 阶段：9 — 交接
- 日期：2026-12-02
- 状态：第 8 阶段批准（DEC-108）后准备交接。PTS-001–PTS-010 编码已于 2026-12-02 授权（DEC-109）。仍**不**授权部署、生产主机或邮件提供方。
- 包：`docs/ui-ux/personal-time/search/` — S-10 `/search` 与 S-11 `/u/:username`（DEC-094–DEC-108）。S-01–S-09 继承，不重设计。
- 计划：PTS-006–PTS-009 呈现增量已于 2026-12-02 写入 `docs/technical/personal-time/search/10-implementation-plan.md`（DEC-108）。行为基线仍为 DEC-099。
- 英文文件为权威文本。本文件为翻译。
- `/search` 与 `/u/:username` 的 `apps/website` 运行时截图：**NOT RUN**（本次实现未跑网站进程；不是部署）。

## 1. 包索引（已批准产物）

| 文档 | 角色 |
|---|---|
| `00-design-requirements.md` | 第 0 阶段就绪 |
| `01-information-architecture.md` | 第 1 阶段 IA（DEC-100） |
| `02-user-flows.md` | F-S01–F-S05（DEC-100） |
| `03-screen-inventory.md` | S-10、S-11；S-01–S-09 继承（DEC-100） |
| `04-wireframes.md` | 第 4 阶段结构（DEC-104） |
| `05-visual-design.md` | 已登录工作区高保真（DEC-105） |
| `06-interaction-specifications.md` | I-S01–I-S08（DEC-105） |
| `07-design-system.md` | 设计系统总览和治理 |
| `08-design-review.md` | 第 7 阶段 PASS with findings；001–010、013、014 已关闭；011 由 DEC-108 关闭；012 可选 |
| `09-visual-references.md` | 简报 + 方向 W 关卡 1（DEC-101、DEC-102） |
| `10-design-tokens.md` + `tokens/design-tokens.json` | 已登录工作区基线（DEC-103） |
| `11-component-specifications.md` | PTS-C01–PTS-C06（DEC-103） |
| `12-page-specifications.md` | S-10 / S-11 页面合约（DEC-104） |
| `13-visual-validation.md` | 第 6 阶段证据 + 对比度 + 简报契合 |
| `14-implementation-readiness.md` | 第 8 阶段已批准（DEC-108） |
| `previews/direction-w.html` | 关卡 1 已登录工作区权威 |
| `previews/hifi-s10-s11.html` | 第 5 阶段与令牌对齐的高保真 |
| `previews/gate2-component-gallery.html` | 关卡 2 标本 |
| `previews/screenshots/` | 第 6/7 阶段渲染证据 |

首期页 S-01–S-09 仍在 `docs/ui-ux/personal-time/`。方向 N 为历史记录 / 未选用。

## 2. 范围约束（有约束力）

| 约束 | 来源 |
|---|---|
| 仅 S-10 与 S-11 为新表面 | DEC-100；技术设计网站路由 |
| S-01–S-09 保留；`/calendar` 仍调用 `GET /api/calendar` | 首期 IA；TD-PT-S2 |
| 须登录；登出显示现有登出结果 | BR-L1、BR-L3 |
| 一个搜索框；不修剪 `q`；用户名匹配优先，否则昵称 | BR-L1、DEC-096 |
| 结果只显示用户名与昵称，永不显示邮箱 | BR-L1、DEC-015 |
| 空结果与无匹配为空列表；无注销说明；无「q as entered」产品句 | BR-L1、BR-L2、DEC-107 |
| 访客：仅公开已排定；标注时区；无写入或选择 | BR-L3、BR-L9、AC-L15 |
| 主人在 S-11：公开与私密；写入方式与现有日历相同 | BR-L9、AC-L14 |
| S-11 不调用 `GET /api/calendar`，不复用未改的 `CalendarForm` | 技术设计 §6 |
| 无分享、团队、桌面搜索、暗色模式或主题切换 | PRD 后续交付；DEC-079 无主题表面 |
| 公开、私密、跳过、须选择时刻、共享失败不能仅靠颜色理解 | PRD；首期约束 |
| 在 S-11 上 chrome 的 New event 仍打开会话主人的创建页 | DEC-100 |
| Search 作为目的地出现在已登录 chrome | DEC-100 |
| 字段边框保持继承 `#d8dfeb` 直至 DEC-079 | DEC-106 |
| Q-S-03、DEC-023、DEC-038、DEC-079 保持开放 | PRD / 决策 |

## 3. 口味约束（以后批准的页面集可替换）

| 偏好 | 说明 |
|---|---|
| 方向 W / 已登录工作区是关卡 1 视觉权威 | DEC-102 |
| Search 是第四个主导航项；S-11 不在该导航中 | 位置与图标处理是口味。目的地存在是范围（DEC-100）。 |
| S-10 与 S-11 应与正在运行的工作区同一产品，而不是分叉的视觉系统 | DEC-101 / DEC-102 |
| 仅浅色表面；不发明主题切换 | 简报口味；PRD 无主题偏好 |
| 放大镜描边图标加文案 Search | PTS-C01 |
| 事件卡片、靛蓝导轨、紫罗兰操作色 | 方向 W / 正在运行的工作区 |

## 4. 已应用的计划增量

已于 2026-12-02 写入 `docs/technical/personal-time/search/10-implementation-plan.md` 的 **PTS-006–PTS-009**（DEC-108）：

- 已登录 chrome 含 Search 作为第四个导航项（`/search`）。仅 S-10 上 `aria-current`。S-11 不在导轨。chrome New event 仍是会话主人的创建页。
- 主人与访客 `/u/:username` 使用同一 chrome；Search 在场且非当前。
- 首期**页面正文与表单**仍不得自带搜索字段。共享已登录 chrome **可以**包含 Search 导航项。未登录首期页仍不得显示 Search。
- 视觉系统：`05-visual-design.md`、I-S01–I-S08、PTS-C01–PTS-C06、`12-page-specifications.md`、`tokens/design-tokens.json`。映射到现有 `globals.css`。无 token 编译器。无方向 N。无未改的 `CalendarForm`。不重绘 S-01–S-09。DEC-106 / DEC-107 仍有效。
- PTS-001–PTS-005、PTS-010、API 契约、MySQL 存储、`GET /api/calendar` 仅主人，均未改。

## 5. 实现备注（仅在另行授权编码后）

- S-10 与 S-11 使用已登录工作区语义/组件 token；映射到现有 `apps/website/app/globals.css` 自定义属性。不新增 token 编译器。
- 已记录绘制例外：时区行 13px；卡片内边距 18×20（`component.card.padding` 仍为 24px）；字段最大宽 420px、范围输入 180px；Show range 在工具栏第二行。
- 未就绪的 Show range / Submit choice 使用安静面。主人 Event / Series / This occurrence 使用 `action-primary`。空地点省略地点行。
- 编码与测试期间，将运行时 `/search` 与 `/u/:username` 对照关卡 1 / 第 5 阶段标本。第 6 阶段 `apps/website` 证据目前为 **NOT RUN**。其余状态窄视口为 **NOT RUN**。主人 skipped 行在 HTML 中，不在 800px 画面内。
- 字段边框 1.34:1 FAIL 继续跟踪（DEC-106）。不得记为 PASS。
- Q-S-03 仍开放：发送明确的民用 `from`/`to`；不发明产品默认值。

## 6. 仍未授权

- `apps/` 中的应用代码
- 依赖安装、CI 变更、部署、生产主机
- 删除应用代码
- 超出已批准 PTS-006–PTS-009 呈现增量的 PRD 或技术设计重设计
- 通过发明关闭 Q-S-03、DEC-023、DEC-038 或 DEC-079

## 7. 下一步请求

实现 PTS-001–PTS-010（含 PTS-006–PTS-009 下的已登录工作区绘制）之前，须**另行明确的编码授权**。本交接本身不是该授权。
