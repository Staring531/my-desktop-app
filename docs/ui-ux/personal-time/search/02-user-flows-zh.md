# 用户流程：搜索与用户名日历

- 阶段：1 — 信息架构、用户流程和屏幕清单
- 日期：2026-12-02
- 状态：用户于 2026-12-02 随结构基线一并接受这些流程（DEC-100）。它们不增加业务规则。这次接受不批准视觉方向、token、线框或应用代码。
- 依据：已批准的个人时间 PRD 下一批网站交付文字、已批准的搜索切片技术设计，以及 `01-information-architecture.md`。
- 被拒绝的命令不改变已存储的行。页面显示该次请求返回的 `result`。它不计算第二份匹配列表或第二次重叠。
- 本文件不替代 `docs/ui-ux/personal-time/02-user-flows.md`。英文文件是规范文本。

## F-S01 搜索人

- 行为人：当前会话中的已验证用户。
- 进入：S-10，包括从已登录外壳进入。
- 退出：该 `q` 的 `accounts` 列表、空列表、`logged_out` 或 `operation_failed`。

页面发送未经修剪的 `q`。缺少 `q` 与空字符串是空列表。仅有 U+0020 空格是空列表。若文本等于用户名，API 最多返回那一个账户。若不等于任何用户名，API 返回每个已存储昵称等于整段文本的已验证账户。页面显示用户名与昵称，或仅用户名。永不显示邮箱。

```mermaid
flowchart TD
  s10[S-10 搜索] --> send["GET /api/search?q="]
  send --> result{结果}
  result -->|ok 有行| list[用户名与昵称，无邮箱]
  result -->|ok 空| none[空列表，无注销说明]
  result -->|logged_out| out[现有未登录结果]
  result -->|operation_failed| fail[S-10 显示该结果]
  list --> s11[每行打开 S-11]
```

追溯：BR-L1、DEC-096。AC-L01、AC-L12。搜索 `Sam` 时，若没有用户名等于 `Sam`，会找到从 ` Sam ` 存下的昵称。搜索 ` Sam ` 则不会。未登录的人不能搜索。

## F-S02 从搜索打开用户名地址

- 行为人：S-10 上的已登录用户。
- 进入：一条结果行。
- 退出：该用户名的 S-11。

链接是 `/u/` 加上作为单个百分号编码路径段的用户名。页面不把邮箱放进路径。

追溯：BR-L2、BR-L9。AC-L02、AC-L14、AC-L15。

## F-S03 自己的用户名个人日历

- 行为人：当前会话中的已验证主人。
- 进入：该主用户名的 S-11，来自搜索结果或键入的地址。
- 退出：所请求 `from` 与 `to` 的主人正文，或 `logged_out`，或在用户名无法打开时为 `not_found`。

页面向 `GET /api/calendars/:username` 发送民用日期 `from` 与 `to`。它不调用 `GET /api/calendar`。主人看到公开与私密、跳过、以及带两个返回瞬间的 `choice_required`。提交其中一个瞬间时，向 `POST /api/events/:id/choices` 发送该民用日期和该瞬间。创建、编辑、分离与删除使用现有 S-08 以及本正文中的 `id` / `originalStart`。

```mermaid
flowchart TD
  s11[S-11 主人] --> read["GET /api/calendars/:username"]
  read --> body{正文}
  body -->|ok| rows[公开与私密出现]
  body -->|logged_out| out[没有日历、没有事件]
  body -->|not_found| missing[没有日历、没有事件]
  rows --> choice[在 S-11 上选择]
  rows --> s08[S-08 用于创建、编辑、删除]
```

追溯：BR-L9。AC-L14。此地址上的首期日历行为。AC-P03 对 `GET /api/calendar` 与 S-07 仍然成立：另一 cookie 不能在那里打开该日历。

## F-S04 他人的用户名个人日历

- 行为人：另一已登录用户。
- 进入：不是本会话主人的用户名的 S-11。
- 退出：访客时区下的公开已排期出现，或没有日历。

页面按访客的日历日期发送民用 `from` 与 `to`。是否纳入由 API 的绝对重叠决定（DEC-097）。页面不做第二次 `overlaps()` 过滤。它用响应里的 `timezone` 格式化 `start` 与 `end`，并显示该时区名。它显示标题、地点、描述、用户名和当前昵称。它不显示邮箱、私密事件、跳过行或 `choice_required`。此界面不提供创建、编辑、删除或加倍开始。返回的 `date` 可能落在 `[from, to]` 之外；该行仍显示。

```mermaid
flowchart TD
  s11[S-11 访客] --> read["GET /api/calendars/:username"]
  read --> body{正文}
  body -->|ok| pub[仅公开已排期，带时区标签]
  body -->|logged_out| out[没有日历、没有事件]
  body -->|not_found| missing[没有日历、没有事件]
  pub --> noWrite[不能创建、编辑、删除或选择]
```

追溯：BR-L3、BR-L9、DEC-097。AC-L03、AC-L12、AC-L15。地点为空的公开事件显示该字段为空。当主人时区把开始放在与访客不同的民用日期时，访客仍能在与该瞬间重叠的范围内看到它。

## F-S05 已删除或未知用户名

- 行为人：已登录用户，或未登录的人。
- 进入：S-10 搜索该用户名或昵称，或打开旧链接的 S-11。
- 退出：没有来自该已删除或未知身份的账户，也没有来自它的日历或事件。

搜索返回空列表。它不说明已注销还是从未存在。已登录 S-11 为 `not_found`，没有日历、没有事件。未登录 S-11 为 `logged_out`，没有日历、没有事件，包括用户名未知或已注销时。之后复用该邮箱的账户有自己的用户名和自己的链接。

```mermaid
flowchart TD
  gone[已删除或未知用户名] --> search[S-10]
  gone --> page[S-11]
  search --> empty[空的 accounts 列表]
  page --> session{会话}
  session -->|有| nf[not_found，没有日历]
  session -->|无| lo[logged_out，没有日历]
```

追溯：BR-L2。AC-L02、AC-L12。

## 仍然保留的首期流程

F-01 至 F-11，包括 S-07 上的 F-06，不变。另一 cookie 仍不能通过 `GET /api/calendar` 打开主人的日历。S-08 上不带 id 的创建仍是会话主人的日历，包括在 S-11 显示另一用户名时使用外壳的新事件控件。
