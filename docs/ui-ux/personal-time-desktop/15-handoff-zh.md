# UI/UX 交接：Personal Time 桌面端

- 阶段：9 — 交接
- 日期：2026-11-27
- 状态：第 8 阶段批准（DEC-091）后准备交接。**本交接不是编码授权。** 在任何 `apps/` 编辑、依赖安装、CI 变更、删除应用代码或部署之前，须等待用户另行明确授权。
- 包：`docs/ui-ux/personal-time-desktop/` — DEC-087–DEC-091 下的 Soft Signal 壳新增表面。
- 计划：Soft Signal 呈现增量已于 2026-11-27 写入 `docs/technical/personal-time/desktop/10-implementation-plan.md` 的 PTD-005（DEC-091）。行为基线仍为 DEC-086。
- 英文文件为权威文本。本文件为翻译。
- 壳失败路径的 Electron 运行时截图：在编码授权与桌面构建前为 **NOT RUN**。

## 1. 包索引（已批准产物）

| 文档 | 角色 |
|---|---|
| `00-deviation-page-reuse.md` | DEC-087 页面复用偏离 |
| `00-readiness-report.md` | 第 0 阶段 |
| `01-information-architecture.md` | 第 1 阶段 IA（DEC-088） |
| `02-user-flows.md` | F-D01–F-D04（DEC-088） |
| `03-screen-inventory.md` | DS-01–DS-03；S-01–S-09 继承（DEC-088） |
| `04-wireframes.md` | DS-01 低保真结构 |
| `05-visual-design.md` | Soft Signal 高保真绘制 |
| `06-interaction-specifications.md` | I-D01、I-D02、I-D03 |
| `08-design-review.md` | 第 7 阶段通过；UX-PTD-REV-001–006 已解决 |
| `09-visual-references.md` | 简报 + Soft Signal 关卡 1（DEC-089） |
| `10-design-tokens.md` + `tokens/design-tokens.json` | Soft Signal 基线（DEC-090） |
| `11-component-specifications.md` | PTD-C01–PTD-C03（DEC-090） |
| `12-page-specifications.md` | DS-01 页面合约 |
| `13-visual-validation.md` | 第 6 阶段证据 + 对比度 + 简报契合 |
| `14-implementation-readiness.md` | 第 8 阶段已批准（DEC-091） |
| `previews/direction-b-ds01.html` | 关卡 1 Soft Signal 权威 |
| `previews/ds01-hifi.html` | 第 5 阶段与令牌对齐的高保真 |
| `previews/gate2-component-gallery.html` | 关卡 2 标本 |
| `previews/screenshots/` | 第 6/7 阶段渲染证据 |

网站页 S-01–S-09 仍在 `docs/ui-ux/personal-time/`（DEC-087）。

## 2. 范围约束（有约束力）

| 约束 | 来源 |
|---|---|
| 桌面匹配网站首交付；页面相同；本应用无搜索/分享/团队 | DEC-083 / 第 2A 节 |
| Electron 加载网站来源（TD-PT-4）；无页面副本；无 preload；cookie 在 Electron 罐 | DEC-085 / TD-PT-4 |
| 本包仅 DS-01 为新增用户可见壳表面 | DEC-087；第 1 阶段 |
| DS-02 / DS-03 仅为行为；无专用营销或拒绝屏 | TD-PT-4；第 1 阶段 |
| S-01–S-09 继承；本包不重设计 | DEC-087 |
| 首次加载失败：网站无法打开；不是 API `result`；无业务行 | TD；PTD-005 |
| 一个产品窗口；无第二窗口；已退役团队路径不可达 | TD-PT-4；PTD-003/006 |
| AC-L13：同一账户 → 桌面登录后同一日历/事件 | PRD；PTD-008 |
| Q-02、Q-03、Q-04、DEC-038、DEC-079 保持开放 | PRD / 决策 |

## 3. 口味约束（可由日后批准的页面集取代）

| 偏好 | 说明 |
|---|---|
| Soft Signal（方向 B）为关卡 1 视觉权威 | DEC-089 |
| 冷中性氛围画布 + 单块描边消息面板（PTD-C02）；不是卡片堆 | Soft Signal / DEC-089–090 |
| 克制几何点缀；无闪屏插画或营销 CTA 簇 | 简报 / Soft Signal |
| 仅浅色表面；不发明主题切换 | 简报口味；PRD 无主题偏好 |
| 动效无（0ms）；减少动效因省略而相同 | DEC-090 令牌 |
| 拒绝或失败的首次加载共用一套失败呈现 | 与 TD 同一句对齐 |

## 4. 已应用的计划增量

于 2026-11-27（DEC-091）仅写入 **PTD-005**：

- Soft Signal 呈现来源：`05-visual-design.md`、`06` I-D01、`11` PTD-C01–C03、`12` DS-01、`tokens/design-tokens.json`
- 将 Soft Signal 令牌映射为 Electron 壳失败表面上的普通 CSS 自定义属性
- 为此不加令牌编译器 / 新样式依赖
- 不将网站 Agenda 令牌或靛/紫工作区身份用作壳品牌
- TD 措辞与行为（权限、不发明 API `result`）不变
- PTD-001–004 与 PTD-006–010 范围不变

## 5. 实施说明（仅在另行授权编码时）

- DS-01 消费 Soft Signal 语义/组件令牌；映射为 CSS 自定义属性。
- 陈述为单一标题（`<h1 class="statement">`）；支持为次要文本；点缀标记为装饰（`aria-hidden`）。
- 除非日后 TD/产品变更要求，DS-01 上无交互控件或恢复 UX。
- 首次加载成功后，网站页及其视觉权威管辖呈现。
- 编码与测试阶段将运行时 Electron 壳失败与关卡 1 / 第 5 阶段标本对照；第 6 阶段 Electron 证据当前为 **NOT RUN**。

## 6. 仍未授权

- `apps/` 中的应用代码
- 依赖安装、CI 变更、部署、生产主机
- 删除应用代码（编码授权后按 PTD-006 规则另议除外）
- 超出已批准 PTD-005 呈现增量的 PRD 或技术设计重设计
- 通过发明关闭 Q-02、Q-03、Q-04、DEC-038 或 DEC-079

## 7. 下一步请求

在实施 PTD-001–PTD-010（含 PTD-005 下 Soft Signal 绘制）之前，需要**单独、明确的编码授权**。本交接本身不是该授权。
