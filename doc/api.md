### SystemLayout

系统初始化布局组件，提供页面整体结构，包含侧边菜单、用户信息、页面内容区和移动端工具栏。支持桌面端和移动端两种模式。

#### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `className` | `string` | - | 自定义类名 |
| `menu` | `object` | - | 菜单配置对象，详见 Menu 配置 |
| `background` | `string` | `linear-gradient(0deg, #BBCFE7 0%, #BBCFE7 100%), #FFFFFF` | 布局背景样式 |
| `menuMaxWidth` | `string` | `254px` | 菜单展开时的最大宽度（桌面端） |
| `menuMinWidth` | `string` | `84px` | 菜单收起时的最小宽度（桌面端） |
| `logo` | `ReactNode` \| `string` \| `object` \| `null` \| `false` | 默认 Logo | Logo 节点。推荐直接传 JSX（如 `<img src={…} />` 或业务 Image）。不传时显示默认 Logo；传 `null` / `false` 不显示。兼容 `string` URL 与旧对象 `{ src }`（不再支持按文件 `id` 解析） |
| `menuHeader` | `ReactNode` \| `function` | 默认 UserCard | 菜单头部内容，函数形式接收 `{ menuOpen, userCard }` 参数。可与 `ModuleSwitcher` / `MenuHeaderStack` 组合实现子系统切换（参考 talent-saas TenantAdmin） |
| `userInfo` | `object` | - | 用户信息，详见 userInfo 配置 |
| `aiDialog` | `object` | `null` | AI 对话框配置，包含 `title` 和 `content` 字段 |
| `openScrollbar` | `boolean` | - | 是否开启自定义滚动条（SimpleBar），默认桌面端开启、移动端关闭 |
| `isMobile` | `boolean` | - | 是否强制移动端模式，不设置时自动检测 |
| `toolbarTarget` | `HTMLElement` | `document.body` | 移动端工具栏 Portal 的目标容器 |
| `toolbarMinimal` | `boolean` | `false` | 移动端底部工具栏是否使用极简模式。`false` 为普通模式（展示标题与选中背景），`true` 为极简模式（仅图标） |
| `children` | `ReactNode` | - | 页面内容，通常为 Page 组件 |

#### 移动端规范

移动端按触控与可读性要求统一尺寸。是否为移动端统一以 Layout 的移动端状态为准（`isMobile` 属性，或视口 / 预览边界宽度 ≤ 768px），不按内容区宽度判断：桌面端即使侧边菜单让内容区窄于 768px，也保持桌面尺寸。

- 正文字号 15px（antd token `fontSize: 15`），标签、辅助说明等次要文字保持 13–14px
- antd 控件默认 `componentSize="large"`（高 40px），`components-core:FormInfo` 字段同样放大到 40px
- 所有输入框（含 TablePage 搜索框等固定尺寸控件）字号不低于 16px，iOS 聚焦输入框时不会缩放页面
- 页面左右与内容区边距 16px，导航标题 17px 加粗，导航栏圆钮 40px
- FormInfo / InfoPage 的分组（`.ant-card.part`）渲染为玻璃卡片，移动端内边距 16px
- 底部 Toolbar 高 62px、左右边距 20px；与 Page.Footer 合并时，底栏态（左侧圆钮 + 底栏）整行 48px，展开导航态右侧圆钮与 Toolbar 同为 62px，圆钮与底栏间距 12px

#### userInfo 配置

| 属性 | 类型 | 说明 |
|------|------|------|
| `name` | `string` | 用户名 |
| `email` | `string` | 邮箱 |
| `avatar` | `ReactNode` \| `string` | 头像。推荐传 JSX；传 `string` 时用 antd Avatar 的 `src` |
| `phone` | `string` | 手机号 |
| `description` | `string` | 描述信息 |
| `extra` | `ReactNode` | 额外展示内容（展开态显示在用户信息下方）。常用于传入外部语言切换组件（如 `components-admin:Account@Language`）；槽位样式由 UserCard `user-extra` 提供 |

#### aiDialog 配置

| 属性 | 类型 | 说明 |
|------|------|------|
| `title` | `string` | 对话框标题 |
| `content` | `ReactNode` | 对话框内容 |

> AI 对话框在桌面端支持三种状态：`closed`（关闭）、`small`（小窗口）、`inner`（内嵌面板），通过菜单底部入口按钮打开；`small` 与 `inner` 之间可通过窗口右上角图标切换。
>
> 移动端入口为悬浮在右下角（工具栏上方）的可拖动按钮，点击后以全屏形式展示对话框，仅提供关闭按钮，不支持内嵌面板模式。

---

### Menu 配置

Menu 组件由 SystemLayout 的 `menu` 属性配置，不需要单独使用。

#### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `base` | `string` | `''` | 菜单基础路径，用于路由匹配时去除路径前缀 |
| `items` | `array` | - | 菜单项数组，详见 menu items 配置 |
| `activeKey` | `string` \| `function` | - | 当前激活项的 key，函数形式为 `(item, { menuOpen, base }) => boolean` |
| `onChange` | `function` | - | 菜单项点击回调 `(item, { menuOpen, base }) => void` |

#### menu items 配置

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `key` | `string` | `path` 或 `index` | 唯一标识 |
| `path` | `string` | - | 路由路径，点击后导航至 `base + path` |
| `label` | `string` | - | 显示文本 |
| `icon` | `string` \| `function` \| `ReactElement` \| `object` | - | 图标配置，详见 icon 配置 |
| `group` | `string` | - | 分组名称，相同 group 的项会归为一组 |
| `groupLabel` | `string` | - | 分组显示文本，默认使用 `group` |
| `toolbar` | `boolean` | `false` | 是否在移动端底部工具栏中显示 |
| `badge` | `number` \| `boolean` \| `object` | - | 徽标。数字为数量，`true` 为圆点，对象透传给 antd `Badge`（如 `{ count, dot, overflowCount, showZero }`）。展开菜单时显示在文字右侧，收起菜单和 Toolbar 显示在图标角上 |
| `onClick` | `function` | - | 自定义点击回调 `(item, { menuOpen, base, event }) => void`，设置后不会自动导航 |

#### icon 配置

icon 支持多种格式：

- **string**：图标类型名，如 `'icon-assignment_ind'`，使用 `@kne/react-icon` 渲染
- **function**：`({ active, menuOpen }) => string`，根据激活状态和菜单展开状态返回图标名
- **ReactElement**：自定义图标元素
- **object**：`{ type: string, ... }`，props 传递给 Icon 组件

---

### Page

页面内容区组件，作为 SystemLayout 的子组件使用，提供标题栏、操作按钮、返回按钮等功能。

#### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `ReactNode` | - | 页面标题 |
| `extra` | `ReactNode` | `null` | 标题栏右侧自定义内容，设置后替代 `buttonProps` |
| `back` | `boolean` | - | 是否显示返回按钮，点击调用 `navigate(-1)` |
| `buttonProps` | `object` | - | 操作按钮组配置，传递给 `@kne/button-group` 的 ButtonGroup 组件 |
| `toolbar` | `boolean` | `true` | 是否显示移动端底部工具栏 |
| `navbar` | `boolean` | `true` | 是否显示顶部导航栏 |
| `noPadding` | `boolean` | - | 是否移除内容区内边距 |
| `children` | `ReactNode` \| `function` | - | 页面内容 |

#### children 为函数时

当 `children` 为函数时，Page 将渲染控制权交给子组件，函数接收以下参数：

| 参数 | 类型 | 说明 |
|------|------|------|
| `navbar` | `ReactElement` | 导航栏元素 |
| `className` | `string` | 内容区类名（包含 noPadding 等修饰类） |
| `render` | `function` | 标准渲染函数，`({ children, className }) => ReactElement`，用于包裹自定义内容以保持标准页面结构 |
| `pageLoading` | `ReactElement` | 加载状态元素（含骨架屏），可直接返回以显示加载状态 |

#### buttonProps 配置

| 属性 | 类型 | 说明 |
|------|------|------|
| `showLength` | `number` | 直接显示的按钮数量，其余收起到"更多"按钮中 |
| `list` | `array` | 按钮配置数组，每项为 antd Button 的 props |
| `moreType` | `string` | "更多"按钮的类型 |

#### 移动端导航栏右侧

移动端右侧由独立的玻璃圆钮组成，常态与滚动后的胶囊态形态一致：

- `buttonProps`：全部按钮收进"更多"圆钮，点击后向右下展开菜单，`showLength`、`more`、`placement` 由 Page 接管
- `extra`：放在玻璃胶囊内，渲染结果为空时自动隐藏
- 用户头像：始终显示头像圆钮（未配置 `userInfo.avatar` 时为默认头像），点击打开左侧菜单

#### 移动端菜单入口

- 一级页面（不传 `back`）：左上角为菜单按钮，右侧头像圆钮同样可打开菜单
- 二级页面（传 `back`）：左上角只放返回按钮，通过右侧头像圆钮打开菜单；`back` 只用于从上级页面进入的页面

#### Page.PageLoading

加载状态子组件，展示 Skeleton 骨架屏。

#### Page.Footer

贴在 Page 内容列底部的操作栏。宽度等于内容列，不吃 `.page-children` / `.page-inner` 的内边距。用它包住按钮或其他操作内容；同一页只放一个。

```jsx
<Page title="工单">
  <div>表单内容</div>
  <Page.Footer>
    <Button>取消</Button>
    <Button type="primary">提交</Button>
  </Page.Footer>
</Page>
```

| 属性 | 类型 | 说明 |
|------|------|------|
| `children` | `ReactNode` | 底栏内容，右对齐 |
| `className` | `string` | 追加到根节点，可覆盖默认样式 |
| `icon` | `string` \| `ReactNode` | 移动端与 Toolbar 合并时，底栏收起成圆钮所显示的图标；字符串按 system 图标字体渲染。默认为 `FooterOpenIcon`（左右切换箭头，表示切回底部操作栏），可从本库引入复用 |

底栏会 portal 到内容列底部，并写入 `--page-footer-height`，让滚动内容停在底栏上方。

移动端：

- `toolbar={false}` 时底栏贴住页面底边，并在底栏内留出安全区。
- 当前页显示 Toolbar 时，底栏与 Toolbar 合并为同一行：默认展示底栏，Toolbar 收成左侧圆钮（显示当前导航项图标）；点圆钮展开 Toolbar，底栏收成右侧圆钮，点它切回底栏。展开 Toolbar 后滚动页面也会自动切回底栏。展示底栏时向下滚动，左侧圆钮缩向左下角，底栏收成右侧圆钮并缩向右下角，与普通 Toolbar 的滚动收缩一致，停止滚动后放开。
- 手机预览框内会挂到预览边界，而不是浏览器视口。

---

### useLayoutContext

获取 Layout 上下文的 Hook，在 SystemLayout 内部的子组件中使用。

```js
import { useLayoutContext } from '@kne/system-layout';
const { setToolbarShow, setNavbarShow, setMenuOpen, deviceIsMobile, logo, userAvatar } = useLayoutContext();
```

#### 返回值

| 属性 | 类型 | 说明 |
|------|------|------|
| `setToolbarShow` | `(show: boolean) => void` | 控制移动端底部工具栏显示/隐藏 |
| `setNavbarShow` | `(show: boolean) => void` | 控制移动端顶部导航栏显示/隐藏 |
| `setMenuOpen` | `(open: boolean \| function) => void` | 控制菜单展开/收起 |
| `deviceIsMobile` | `boolean` | 当前是否为移动端模式 |
| `toolbarShow` | `boolean` | 移动端底部工具栏当前是否显示 |
| `toolbarMinimal` | `boolean` | 移动端工具栏是否为收起后的窄高度 |
| `logo` | `ReactNode` \| `null` | 已解析的 Logo 节点，不显示时为 `null` |
| `userAvatar` | `ReactNode` \| `string` | 用户头像（与 `userInfo.avatar` 一致） |

---

### ModuleSwitcher / MenuHeaderStack

侧栏子系统切换 UI（样式在本包内）。业务只传模块列表与 `onChange`；语言切换等仍由外部组件经 `userInfo.extra` 传入。

```js
import SystemLayout, { ModuleSwitcher, MenuHeaderStack } from '@kne/system-layout';

<SystemLayout
  userInfo={{
    name: 'Lucy',
    extra: <Language colorful={false} /> // 外部组件
  }}
  menuHeader={({ menuOpen, userCard }) => (
    <MenuHeaderStack menuOpen={menuOpen}>
      {userCard}
      <ModuleSwitcher
        menuOpen={menuOpen}
        modules={[
          { key: 'hiring', label: '招聘入职', description: '…', tone: 'indigo', icon: <Icon /> },
          { key: 'people', label: '组织人事', tone: 'teal', icon: <Icon /> }
        ]}
        activeKey={activeModule}
        onChange={setActiveModule}
        currentHint="当前模块"
        switchCaption="切换子系统"
      />
    </MenuHeaderStack>
  )}
  menu={{ base, items }}
/>
```

#### ModuleSwitcher 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modules` | `array` | `[]` | `{ key, label, description?, icon?, tone?: 'indigo'\|'teal'\|'amber', disabled? }` |
| `activeKey` | `string` | - | 当前模块 key |
| `onChange` | `(key) => void` | - | 切换回调 |
| `menuOpen` | `boolean` | `true` | 与侧栏展开态同步 |
| `currentHint` | `string` | - | 触发器上方小字提示 |
| `switchCaption` | `string` | - | 下拉面板标题 |

`MenuHeaderStack`：`menuOpen` + `children`，用于纵向堆叠 userCard 与 ModuleSwitcher。

---

### isMobile

同步检测当前设备是否为移动端，基于 `window.matchMedia` 和移动端断点（768px）判断。

```js
import { isMobile } from '@kne/system-layout';
const mobile = isMobile(); // boolean
```

### useIsMobile

响应式移动端检测 Hook，窗口尺寸变化时自动更新。

```js
import { useIsMobile } from '@kne/system-layout';
const mobile = useIsMobile(); // boolean
```

### MOBILE_BREAKPOINT

移动端断点常量（`768px`），可与 `@kne/responsive-utils` 配合使用。

```js
import { MOBILE_BREAKPOINT } from '@kne/system-layout';
```

---

### themeToken

Ant Design 主题 Token 配置对象，将 `Input`、`InputNumber`、`Card`、`Tree`、`Select`、`DatePicker` 组件的背景色设为透明，适配 SystemLayout 的半透明背景风格。

```js
import { themeToken } from '@kne/system-layout';
// 在 ConfigProvider 中使用
<ConfigProvider theme={themeToken}>
  <SystemLayout>...</SystemLayout>
</ConfigProvider>
```

---

### Card / CARD_THEME（卡片体系）

从 `@kne/system-layout` 引入 `Card`、`CARD_THEME`、`BOX_THEME` 及相关组件即可；加载时自动合并系统 card 主题，日常**无需**再调 `preset`。

约定：

1. `theme={CARD_THEME.xxx}` 或 `theme={BOX_THEME.halo}` 选主题
2. **不要**在业务 SCSS 里再写卡片背景 / 边框 / 阴影来「对齐玻璃」
3. 仅当需要**扩展/覆盖**主题时，再使用 `preset` / `createCardTheme`（业务配置优先级最高）

完整视觉对照见示例 **「Card 卡片体系」**。

```jsx
import { Card, CARD_THEME, PersonalCard, BOX_THEME } from '@kne/system-layout';
import '@kne/system-layout/dist/index.css';

<Card theme={CARD_THEME.glass} title="入职清单" extra="2/4">
  …
</Card>
<Card theme={CARD_THEME.section} title="任务" extra={<Filters />}>
  …
</Card>
<Card theme={BOX_THEME.halo} title="就绪度" prefix={<Icon />} footer={<Metrics />}>
  …
</Card>
<PersonalCard … />
```

#### 体系分层

| 层级 | 常量 | 说明 |
|------|------|------|
| 玻璃系 | `CARD_THEME` | `glass` / `solid` / `tint` / `accent`：liquid glass，融入 SystemLayout 半透明背景 |
| 结构系 | `CARD_THEME` | `banner` / `panel` / `section`：固定结构或实心底，不走玻璃色板 |
| 外观主题 | `BOX_THEME` | `ribbon` / `inset` / `halo` / `split` |

#### 主题优先级（后写覆盖先写）

1. 包内预置外观主题（`BOX_THEME`）
2. **包加载时合并的系统主题**（`CARD_THEME`，业务零启动代码）
3. **业务 `preset` / `createCardTheme`（最高）**

同主题名、同字段以业务为准。

#### CARD_THEME

| 常量 | 值 | 类型 | 适用场景 |
|------|------|------|------|
| `CARD_THEME.glass` | `'system-glass'` | 玻璃 | 默认内容卡：通透 liquid glass |
| `CARD_THEME.solid` | `'system-solid'` | 玻璃 | 列表项 / 浮层：更致密，信息密时更易读 |
| `CARD_THEME.tint` | `'system-tint'` | 玻璃 | 欢迎区 / 提示区：主色染色，标题跟主色 |
| `CARD_THEME.accent` | `'system-accent'` | 玻璃 | 统计 / 概览：liquid glass + 顶部主色色带 |
| `CARD_THEME.banner` | `'system-banner'` | 结构 | 洞察/引导横幅：多色洗底；`prefix` + 标题/描述 + 右侧 `extra` 网格 |
| `CARD_THEME.panel` | `'system-panel'` | 结构 | 实心底面板：白底浅边 + 轻阴影（对照表、缺口列表） |
| `CARD_THEME.section` | `'system-section'` | 结构 | 分区卡：白底无阴影；**标题左侧主色竖条**；筛选 / 分栏等放 `extra` |

玻璃系绘制：半透明渐变底、斜向高光、白描边，并对背景做 `blur(20px) saturate(180%)`，与 Toolbar、胶囊导航一致。

#### BOX_THEME

| 常量 | `theme` | 说明 |
|------|---------|------|
| `BOX_THEME.ribbon` | `ribbon` | 顶栏色带 + 嵌套条目（子 `Card` 作为条目） |
| `BOX_THEME.inset` | `inset` | 白底容器 + 浅色内嵌条目 |
| `BOX_THEME.halo` | `halo` | 光晕底 + 圆环媒体区 + 底栏指标（适合 `prefix` / `footer`） |
| `BOX_THEME.split` | `split` | 渐变底 + 内容区双栏子卡 |

#### 常用组合

| 需求 | 推荐 |
|------|------|
| Layout 内普通内容块 | `CARD_THEME.glass` |
| 欢迎条 / 轻提示 | `CARD_THEME.tint` |
| 数字指标格 | `CARD_THEME.accent` + `color` |
| 带图标 CTA 横幅 | `CARD_THEME.banner` + `prefix` + `extra` |
| 白底对照/缺口面板 | `CARD_THEME.panel` |
| 带左侧强调条的分区（任务列表等） | `CARD_THEME.section`，工具区放 `extra` |
| 能力/就绪度光晕卡 | `BOX_THEME.halo` |
| 色带 + 条目列表 | `BOX_THEME.ribbon`，子节点用无 theme 的 `Card` |

#### Card 常用属性

| 属性 | 说明 |
|------|------|
| `theme` | 主题名：`CARD_THEME.*` / `BOX_THEME.*` 或自定义名 |
| `color` | 主色；默认跟随 `--sl-primary`，传入则按该色重算色板 |
| `title` / `subtitle` / `description` | 标题区文案 |
| `prefix` / `extra` / `footer` | 前缀媒体、右侧操作、底栏 |
| `padding` / `radius` / `hover` / `colors` | 结构与交互微调；可嵌套子 `Card` |

#### 相关导出

| 导出 | 说明 |
|------|------|
| `Card` / `CARD_THEME` / `BOX_THEME` | 卡片与主题常量（加载即合并系统主题） |
| `createCardTheme` / `getCardTheme` / `listCardThemes` | 注册 / 读取 / 列举主题 |
| `preset` / `globalParams` | 全局主题配置；业务扩展时调用，覆盖包内置 |
| `createThemeColors` / `resolveCreateThemeColors` / `THEME_COLOR_KEYS` / `defaultColors` / `withColors` | 色板工具 |
| `PersonalCard` | 人物卡 |
| `GlassCard` / `ColorfulCard` / `HeaderCard` / `AuroraCard` / `StackCard` / `CardRibbon` | 预置样式卡片 |
| `Result` / `SuccessResult` / `WarningResult` / `ErrorResult` / `InfoResult` | 结果态 |
| `ResultCard` / `ResultCardSuccess` / `ResultCardWarning` / `ResultCardError` / `ResultCardInfo` | 结果卡片 |
| `GlowEffect` / `Zsh` / `Jelly` | 视觉效果组件 |

#### 业务扩展主题（可选）

系统主题已自动生效。仅当要覆盖字段或注册新主题时：

```js
import { preset, CARD_THEME, createCardTheme } from '@kne/system-layout';

preset({
  card: {
    themes: {
      [CARD_THEME.glass]: {
        ...preset().card.themes[CARD_THEME.glass],
        padding: 24
      },
      myBiz: { /* … */ }
    }
  }
});

createCardTheme({ name: 'frostTall', base: CARD_THEME.glass, css: '& { height: 100%; }' });
```

#### 注意

- 引入本库样式：`import '@kne/system-layout/dist/index.css'`
- 玻璃场景不要用默认不透明白卡硬盖；需要实心底时用 `panel` / `section`
- `section` 的左侧竖条依赖标题节点与左 padding（24px）；无 `title` 时不会出现竖条
- 筛选 Tag、Segmented、空状态等是**内容**，放 `extra` / `children`，不要写进主题 CSS

---


### 响应式工具

从 `@kne/responsive-utils` 透传的响应式工具，可通过 SystemLayout 直接引入：

| 导出名 | 说明 |
|--------|------|
| `ResponsiveProvider` | 响应式 Provider 组件 |
| `useBreakpoint` | 断点检测 Hook |
| `useMediaQuery` | 媒体查询 Hook |
| `usePopupContainer` | 弹层容器 Hook |
| `useScrollElement` | 滚动元素 Hook |
| `useResponsiveContext` | 响应式 Context Hook |
| `mobileBreakpoint` | 移动端断点常量（同 `MOBILE_BREAKPOINT`） |
| `RESPONSIVE_CONTAINER_CLASS` | 响应式容器 CSS 类名 |
| `RESPONSIVE_BOUNDARY_CLASS` | 响应式边界 CSS 类名 |
| `RESPONSIVE_SCROLL_CLASS` | 响应式滚动 CSS 类名 |
| `NO_CAPSULE_BTN_CLASS` | 包一层可取消 Layout 内按钮默认胶囊圆角 |
| `LAYOUT_SCOPE_CLASS` | 通用样式作用域。内容 portal 到 `.layout` 外时，挂载点带上此类后按钮胶囊、工具类与主题变量仍然生效 |
