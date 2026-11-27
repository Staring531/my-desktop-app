# 视觉校验：Personal Time 桌面端

- 阶段：6 — 设计系统与视觉校验
- 日期：2026-11-26
- 状态：**壳层包的第 6 阶段记录已完成。** 下方记录了设计产物检查与浏览器渲染的 DS-01 证据。这不是独立审阅（第 7 阶段），不是 `apps/desktop` 的 Electron 运行时校验，也不授权编码。
- 包范围：DEC-087 下的壳新增表面。范围内视觉表面：DS-01 Soft Signal（关卡 1 `direction-b-ds01.html`、第 5 阶段 `ds01-hifi.html`、关卡 2 画廊标本）。S-01–S-09 为继承，**不**在此重验。
- 权威：关卡 1 Soft Signal（DEC-089）；关卡 2 令牌 / 状态矩阵 / PTD-C01–PTD-C03（DEC-090）；第 4–5 阶段规格。
- 英文文件为权威文本。本文件为翻译。
- 截图：`previews/screenshots/`。

## 1. 设计产物检查

| 检查 | 结果 | 证据 | 状态 |
|---|---|---|---|
| 令牌文件 | Soft Signal 基线已批准；别名可解析；未采用网站紫/靛 | `tokens/design-tokens.json`：`meta.status` APPROVED，`visualDirection` soft-signal，`tokenBaselineApproved` true，`gate2Decision` DEC-090 | PASS |
| 关卡 1 页与高保真 | 同一句陈述、辅文、强调线、柔和面板、冷中性底；高保真引用已批准 CSS 变量 | `previews/direction-b-ds01.html` 与 `previews/ds01-hifi.html`；截图 `gate1-soft-signal-wide-*` 与 `ds01-hifi-wide-*` | PASS |
| 组件 | 仅 PTD-C01 / C02 / C03；不重定义网站 PT-C | `11-component-specifications.md`；画廊标本 | PASS |
| 线框 / 页面 / 交互 | DS-01 结构匹配 Soft Signal；不发明恢复控件；DS-02/DS-03 仅行为 | `04-wireframes.md`、`12-page-specifications.md`、`05-visual-design.md`、`06-interaction-specifications.md` | PASS |
| 状态矩阵 | 展示失败；所列控件状态对 DS-01 为 N/A | `10-design-tokens.md` §7；DS-01 无悬停/焦点/危险色控件 | PASS |
| 可追溯性 | F-D01 / DS-01 / I-D01 / PTD-C* / TD-PT-4 / PTD-005 | 第 1–5 阶段文档 | PASS |
| 任意值 | 产品 DS-01 绘制使用已批准语义/组件令牌；预览条元数据仅为标本装饰 | `ds01-hifi.html` `:root` 映射已批准 JSON；例外：预览条 `#7a8491` / `#d7dde5` 标明非产品 | PASS，并记录标本例外 |
| 窗口行为 | 窄视口保留内边距；陈述换行；消息无横向溢出 | 390×844 下 CDP 布局：`overflowX: false`；面板宽 342 | PASS |

## 2. 渲染证据

渲染器：Cursor 浏览器工具对 `previews/` 本地静态服务（HTTP）的 Chromium。不是 Electron `apps/desktop`。仓库未安装新的截图依赖包。

| 文件 | 对象 | 视口元数据 | 说明 |
|---|---|---|---|
| `previews/screenshots/ds01-hifi-wide-1280x800.png` | 第 5 阶段高保真 DS-01 | 1280×800，DPR 1，`Emulation.setDeviceMetricsOverride` 后 `Page.captureScreenshot` | 产品陈述完整可见；Soft Signal 面板居中 |
| `previews/screenshots/ds01-hifi-narrow-390x844.png` | 第 5 阶段高保真 DS-01 | 390×844，DPR 1，移动端 metrics，CDP 截取 | 陈述与辅文完整可见；无横向裁切 |
| `previews/screenshots/gate1-soft-signal-wide-1280x900.png` | 关卡 1 Soft Signal 权威页 | 浏览器工具宽视口截取 | 与关卡 1 页集对照 |
| `previews/screenshots/gate2-gallery-wide-1280x900.png` | 关卡 2 组件画廊 | 浏览器工具宽视口截取 | 标本 / 矩阵支持 |

Electron 壳层首次加载失败的运行时截图：**NOT RUN**（需要编码授权与桌面构建）。实现与该页集的对照属于编码与测试阶段。

## 3. 对比度测量

方法：sRGB 相对亮度、WCAG 2.x 对比度公式，取自已批准原始值。半透明面板按实心白 `#ffffff` 计算文本对比（偏保守）。这些是已批准色对的设计测量值，不是第三方认证审计。

| 色对 | 前景 | 背景 | 比值 | 所用标准 | 结果 |
|---|---|---|---|---|---|
| 面板上的失败陈述 | `#151a22` | `#ffffff` | **17.46:1** | WCAG AA 普通文本 ≥ 4.5:1 | PASS |
| 面板上的失败辅文 | `#5a6573` | `#ffffff` | **5.93:1** | AA 普通 ≥ 4.5:1 | PASS |
| canvas-end 上的失败陈述 | `#151a22` | `#f5f6f8` | **16.15:1** | AA 普通 ≥ 4.5:1 | PASS |
| canvas-end 上的失败辅文 | `#5a6573` | `#f5f6f8` | **5.48:1** | AA 普通 ≥ 4.5:1 | PASS |
| canvas-top 上的失败陈述 | `#151a22` | `#e8eef4` | **14.94:1** | AA 普通 ≥ 4.5:1 | PASS |
| 面板上的强调线 | `#3d5a73` | `#ffffff` | **7.22:1** | 非文本 UI 组件 ≥ 3:1 | PASS |
| 焦点指示 | — | — | — | DS-01 无交互控件（状态矩阵 N/A） | N/A |

DEC-079 仍使产品级无障碍标准保持开放。上表比值仅按常见 WCAG AA 参考阈值做设计校验记录。

## 4. 简报契合检查（依据截图）

依据 `09-visual-references.md` §2（DEC-089），用 `ds01-hifi-wide-1280x800.png` 与 `ds01-hifi-narrow-390x844.png` 检查。

| 简报项 | 结果 | 说明 |
|---|---|---|
| Quiet（安静） | PASS | 平静场；无宣传感 |
| Direct（直接） | PASS | 一句清楚的失败陈述 |
| Honest（诚实） | PASS | 壳层措辞；不是 API `result` |
| Spare（克制） | PASS | 仅强调线 + 陈述 + 辅文 |
| Steady（稳妥） | PASS | 柔和打断，不是闪屏/引导 |
| 反目标：营销闪屏 | PASS | 无英雄区、CTA 簇或欢迎话术 |
| 反目标：第二套产品 IA | PASS | 无侧栏或桌面专属目的地 |
| 反目标：团队 / 忙闲 | PASS | 不存在 |
| 反目标：虚构日历/事件行 | PASS | 辅文明确否定 |
| 反目标：壳层自造 API 结果名 | PASS | 无 `login_rejected` 等 |
| 反目标：重设计 S-01–S-09 | PASS | 仅 DS-01 |

## 5. 限制

- 标本 HTML 上的预览条链接与“Stage 6 evidence…”文案是设计工具装饰，不是产品 UI。产品合同仍是不含该条的 PTD-C01–C03。
- 第 7 阶段后已清理画廊状态文案（UX-PTD-REV-006）。
- 独立 UI/UX 设计审阅：**已运行** — 见 `08-design-review.md`（带发现的通过；发现已解决）。
- Electron 运行时 PTD-005 失败路径截图：**NOT RUN**。

## 6. 处置

壳层包第 6 阶段设计校验已完成。第 7 阶段独立审阅已运行；UX-PTD-REV-001–006 已解决且无需产品决策。Electron 运行时视觉校验仍推迟到编码授权之后。

编码仍为**未授权**。下一步：用户要求时进入第 8 阶段实施就绪。
