用于一个系统初始化布局，提供基础的页面结构和功能模块。

#### 功能模块

- **布局组件（SystemLayout）**：提供灵活的页面布局，支持桌面端和移动端两种模式。桌面端包含可展开/收起的侧边菜单，移动端为侧滑抽屉菜单 + 底部工具栏。
- **页面组件（Page）**：提供标题栏、返回按钮、操作按钮组、加载状态等功能，支持函数式子组件自定义渲染。移动端标题栏滚动时自动收缩为胶囊样式。
- **菜单管理（Menu）**：支持分组、图标、自定义激活项、自定义点击回调，菜单项可配置是否在移动端工具栏中显示。
- **用户信息（UserCard）**：在菜单头部展示用户信息，支持头像、姓名、邮箱、手机号、描述等字段；`extra` 槽可外传语言切换等组件。
- **子系统切换（ModuleSwitcher）**：侧栏模块下拉切换 UI 与样式；经 `menuHeader` + `MenuHeaderStack` 与 userCard 组合，业务只传数据与回调。
- **AI 对话框**：桌面端支持小窗口和内嵌面板两种展示模式；移动端提供可拖动的悬浮入口按钮，点击后全屏展示对话框。
- **响应式工具**：透传 `@kne/responsive-utils` 的响应式工具，支持断点检测、媒体查询、弹层容器等功能。
- **卡片体系（Card / CARD_THEME）**：页面内容卡与主题体系。加载时自动合并系统主题，日常无需调 `preset`。玻璃系 glass/solid/tint/accent；结构系 banner/panel/section；外观主题见 `BOX_THEME`（ribbon/inset/halo/split）。扩展用 `preset` / `createCardTheme`。详见 `doc/api.md`「Card / CARD_THEME」与示例「Card 卡片体系」。
- **主题适配**：提供 `themeToken` 配置，将常用 Ant Design 组件背景色设为透明，适配半透明背景风格。

#### 卡片选用速览

| 场景 | 主题 |
|------|------|
| Layout 内默认内容块 | `CARD_THEME.glass` |
| 欢迎 / 提示 | `CARD_THEME.tint` |
| 统计指标 | `CARD_THEME.accent` |
| 引导横幅（图标 + CTA） | `CARD_THEME.banner` |
| 白底对照面板 | `CARD_THEME.panel` |
| 分区块（左侧强调条 + 工具区） | `CARD_THEME.section` |
| 光晕 / 色带 / 双栏等特殊外观 | `BOX_THEME.halo` / `ribbon` / `inset` / `split` |

#### 注意

* 请不要忘记引用包的样式
* 页面卡片请用本库 `Card` + `CARD_THEME`，勿在业务里自写玻璃背景与边框

```js
import SystemLayout, { Card, CARD_THEME, PersonalCard } from '@kne/system-layout';
import '@kne/system-layout/dist/index.css';
```

#### TODO

- [x] 完成基础布局
- [x] 适配到移动端
- [ ] 完善桌面端 AI 对话框功能
