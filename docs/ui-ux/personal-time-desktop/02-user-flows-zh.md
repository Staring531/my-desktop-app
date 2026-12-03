# 用户流程：Personal Time 桌面端

- 阶段：1 — 信息架构、用户流程与屏幕清单
- 日期：2026-11-26
- 状态：**结构基线已批准**（用户于 2026-11-26 接受，DEC-088）。这些流程不在 DEC-083、TD-PT-4 与 AC-L13 之外新增业务规则。接受不批准视觉方向、令牌、线框或应用代码。编码仍为**未授权**。
- 权威：第 2A 节 / DEC-083 / DEC-084；含 TD-PT-4 的桌面技术设计（DEC-085）；`01-information-architecture.md`；页面复用偏离 `00-deviation-page-reuse.md`。
- 网站产品旅程（注册、验证、登录、找回、日历、事件、账户）仍在 `docs/ui-ux/personal-time/02-user-flows.md`。本文件仅覆盖**壳新增与跨客户端**流程。
- 英文文件为权威文本。本文件为翻译。

## F-D01 首次加载壳失败

- 角色：在网站来源无法加载时启动桌面应用的人。
- 入口：进程就绪（或 macOS 无窗口时激活）尝试首次加载已解析的网站来源。
- 出口：DS-01 显示网站无法打开；不写入业务数据。或首次加载成功，网站页面接管（不在本失败分支内）。

```mermaid
flowchart TD
  ready[就绪或 macOS 激活] --> resolve[解析 WEBSITE_ORIGIN]
  resolve --> load[首次加载网站来源]
  load --> outcome{结果}
  outcome -->|成功| pages[已加载网站 S-01 至 S-09]
  outcome -->|拒绝或失败| ds01[DS-01：网站无法打开]
  ds01 --> noApi[不是 API result；不写入行]
```

追溯：DEC-083 页面宿主；TD-PT-4；`05-application-design.md` §4；`08-error-handling-and-observability.md`；PTD-005。壳失败不是 API `result`。

## F-D02 窗口生命周期

- 角色：Personal Time 桌面入口为产品路径时的 OS / 进程事件。
- 入口：就绪、第二实例、macOS 无窗口时激活，或全部窗口关闭。
- 出口：按约定打开并聚焦一个产品窗口，或应用退出规则。第二实例绝不打开第二个产品窗口。绝不进入已退役的团队路径。

```mermaid
flowchart TD
  event{生命周期事件}
  event -->|就绪| one[打开一个网站来源窗口]
  event -->|第二实例| focus[聚焦已有窗口]
  event -->|macOS 无窗口激活| one
  event -->|全部窗口关闭| quitRules[非 macOS 退出；macOS 保持至退出]
  one --> loadGate{首次加载}
  loadGate -->|成功| pages[网站页面]
  loadGate -->|失败| ds01[DS-01]
  focus --> noSecond[无第二个产品窗口]
```

追溯：TD-PT-4；`05-application-design.md` §1；PTD-003。DS-02 是行为，不是专用屏幕。

## F-D03 跨来源拒绝

- 角色：在已有页面后（或作为首次加载）尝试导航、重定向或打开窗口到与已解析网站来源不同的 URL 的人（或页面脚本）。
- 入口：`will-navigate`、`will-redirect` 或带跨来源 URL 的打开窗口。
- 出口：尝试被拒绝。若已有页面，保持该页可见（DS-03）。若是首次加载，显示 DS-01。

```mermaid
flowchart TD
  attempt[跨来源导航 / 重定向 / 打开窗口] --> deny[拒绝]
  deny --> prior{是否已有页面？}
  prior -->|是| stay[DS-03：保持当前页可见]
  prior -->|否，首次加载| ds01[DS-01]
```

追溯：TD-PT-4；`05-application-design.md` §2；PTD-004。已有页面时跨来源停留在当前页。无单独拒绝营销屏。

## F-D04 网站与桌面同一账户（AC-L13）

- 角色：已通过网站（浏览器）拥有日历/事件数据的已验证所有者，随后使用桌面应用。
- 入口：桌面窗口已加载网站来源；此人在该来源上 Electron 自有 cookie 罐内，通过已加载的网站登录页（S-04）登录。
- 出口：该账户看到与网站相同的日历与事件。不导入系统浏览器罐。无新屏幕。

```mermaid
flowchart TD
  browser[账户 A 在浏览器中已保存事件] --> desk[桌面加载网站来源]
  desk --> login[在桌面罐中于 S-04 登录]
  login --> same[账户 A 看到相同日历与事件]
```

追溯：AC-L13；DEC-083；DEC-084 第 2A 节；TD-PT-4 / Electron 罐中的 TD-PT-3 cookie；PTD-008。验证流程，非设计出的目的地。

## 继承的流程（不重新定义）

| 网站流程 | 桌面处理 |
|---|---|
| `docs/ui-ux/personal-time/02-user-flows.md` 中的 F-01 … F-11 | 首次加载成功后在已加载网站页面内发生。桌面不重设计。 |

## 不在这些流程中

| 项 | 处置 |
|---|---|
| 搜索、分享、团队、他人日历 | 本桌面应用中无流程 |
| 第二个产品窗口 / 团队路径 / `focusWriter` | 排除 |
| 捏造的 Q-02 / Q-03 / Q-04 / DEC-038 答案 | 开放；此处不关闭 |
| 离线模式或由壳捏造的日历数据 | 范围外 |
