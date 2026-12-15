<!--START_SECTION:DOC_MD-->

# system-layout

### 描述

用于一个系统初始化布局

### 安装

```shell
npm i --save @kne/system-layout
```

### 概述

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


### 示例(全屏)

#### 示例样式

```scss
/* 示例样式 - 移动端布局示例无需额外样式 */
```

#### 示例代码

- 基础布局
- 移动端基础布局示例：菜单、工具栏、用户信息；Logo 默认/不显示/失败/JSX；以及经 userInfo.extra 传入的语言切换、经 menuHeader + ModuleSwitcher 的子系统切换（样式在 system-layout，业务组件可外传）
- _SystemLayout(@kne/current-lib_system-layout)[import * as _SystemLayout from "@kne/system-layout"],(@kne/current-lib_system-layout/dist/index.css),antd(antd)

```jsx
const { default: SystemLayout, Page, BarChartIcon, NO_CAPSULE_BTN_CLASS, Card, CARD_THEME, ModuleSwitcher, MenuHeaderStack } = _SystemLayout;
const { Flex, Row, Col, Statistic, Progress, Tag, Typography, Switch, Space, Button, Segmented, Slider, Divider } = antd;
const { useState, useMemo } = React;
const { Text, Title } = Typography;

const STATS = [
  { title: '待办任务', value: 8, suffix: '项', color: '#1677ff' },
  { title: '本月入职', value: 24, suffix: '人', color: '#52c41a' },
  { title: '待面试', value: 15, suffix: '场', color: '#faad14' },
  { title: '离职申请', value: 3, suffix: '份', color: '#ff4d4f' }
];

const DONE_COLOR = '#52c41a';

const ONBOARDING_STEPS = [
  { title: '完善个人资料', desc: '头像、紧急联系人与工资卡信息', date: '10/20', done: true },
  { title: '签署入职文件', desc: '劳动合同与保密协议电子签', date: '10/21', done: true },
  { title: '领取办公设备', desc: '到 IT 服务台领取电脑与工牌', date: '10/28', done: false },
  { title: '参加新人培训', desc: '公司文化与制度培训，周五 14:00', date: '10/31', done: false }
];

const LOGO_OPTIONS = {
  default: undefined,
  empty: null,
  broken: { src: 'https://example.invalid/logo.png' },
  jsx: <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f680.png" alt="logo" />
};

const MODULES = [
  {
    key: 'hiring',
    label: '招聘入职',
    description: 'Onboarding / Hiring Hub',
    tone: 'indigo',
    icon: <span style={{ fontSize: 14 }}>H</span>
  },
  {
    key: 'people',
    label: '组织人事',
    description: 'People Management',
    tone: 'teal',
    icon: <span style={{ fontSize: 14 }}>P</span>
  },
  {
    key: 'review',
    label: '人才盘点',
    description: 'Talent Review',
    tone: 'amber',
    icon: <span style={{ fontSize: 14 }}>R</span>
  }
];

const MENU_BY_MODULE = {
  hiring: [
    { path: '/', label: 'Onboarding', toolbar: true, badge: 8, icon: ({ active }) => (active ? 'home' : 'home_line') },
    { group: 'HIRING', path: '/hiring', label: 'Hiring Hub', toolbar: true, badge: true, icon: 'icon-assignment_ind' },
    { group: 'HIRING', path: '/hiring/application', label: 'Application List', icon: 'icon-assignment' }
  ],
  people: [{ group: 'PEOPLE', path: '/people', label: 'Management', toolbar: true, badge: { count: 120, overflowCount: 99 }, icon: <BarChartIcon /> }],
  review: [
    { group: 'TALENT REVIEW', path: '/talent-review', label: 'Projects', icon: 'icon-manage_accounts' },
    { group: 'TALENT REVIEW', path: '/talent-review/employee', label: 'Employee', toolbar: true, icon: 'icon-groups_2' },
    { group: 'TALENT REVIEW', path: '/talent-review/ai-models', label: 'AI Models', icon: 'icon-network_intelligence' }
  ]
};

const LOCALE_OPTIONS = [
  { label: '中文', value: 'zh-CN' },
  { label: 'EN', value: 'en-US' }
];

/**
 * 演示用语言切换：业务侧可换成 components-admin:Account@Language 等外部组件，
 * 通过 userInfo.extra 传入；槽位样式由 system-layout UserCard.user-extra 提供。
 */
const DemoLanguage = ({ locale, onChange }) => (
  <div className="language">
    <Space split={<Divider type="vertical" />} size={0}>
      {LOCALE_OPTIONS.map(item => (
        <Button
          key={item.value}
          type="text"
          className={['btn-no-padding', 'language-item', locale === item.value ? 'is-active' : ''].filter(Boolean).join(' ')}
          style={locale === item.value ? { color: 'var(--primary-color)', fontWeight: 600 } : undefined}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </Button>
      ))}
    </Space>
  </div>
);

// 布局留白控制面板：悬浮于 Layout 之外（fixed），实时调节 padding 参数
const PaddingControl = ({ value, onChange }) => (
  <Card theme={CARD_THEME.solid} padding={12} hover={false} style={{ position: 'fixed', top: 16, right: 16, zIndex: 1100, width: 220 }}>
    <Flex vertical gap={4}>
      <Text type="secondary">
        布局留白 padding：<Text strong>{value}px</Text>
      </Text>
      <Slider min={0} max={64} step={4} value={value} onChange={onChange} tooltip={{ formatter: v => &#96;${v}px&#96; }} />
    </Flex>
  </Card>
);

const BaseExample = () => {
  const [toolbarMinimal, setToolbarMinimal] = useState(false);
  const [logoMode, setLogoMode] = useState('default');
  const [layoutPadding, setLayoutPadding] = useState(12);
  const [activeModule, setActiveModule] = useState('hiring');
  const [locale, setLocale] = useState('zh-CN');
  const doneCount = ONBOARDING_STEPS.filter(step => step.done).length;
  const percent = Math.round((doneCount / ONBOARDING_STEPS.length) * 100);
  const menuItems = useMemo(() => MENU_BY_MODULE[activeModule] || MENU_BY_MODULE.hiring, [activeModule]);
  const pageTitle = locale === 'en-US' ? 'Onboarding' : '入职工作台';

  return (
    <>
      <PaddingControl value={layoutPadding} onChange={setLayoutPadding} />
      <SystemLayout
        padding={layoutPadding}
        logo={LOGO_OPTIONS[logoMode]}
        toolbarMinimal={toolbarMinimal}
        userInfo={{
          name: 'Lucy L',
          email: 'lucy@company.com',
          extra: <DemoLanguage locale={locale} onChange={setLocale} />
        }}
        menuHeader={({ menuOpen, userCard }) => (
          <MenuHeaderStack menuOpen={menuOpen}>
            {userCard}
            <ModuleSwitcher
              menuOpen={menuOpen}
              modules={MODULES}
              activeKey={activeModule}
              onChange={setActiveModule}
              currentHint={locale === 'en-US' ? 'Current' : '当前模块'}
              switchCaption={locale === 'en-US' ? 'Switch module' : '切换子系统'}
            />
          </MenuHeaderStack>
        )}
        menu={{
          base: '/SystemLayout',
          items: menuItems
        }}
      >
        <Page
          title={pageTitle}
          buttonProps={{
            showLength: 1,
            list: [
              { type: 'primary', children: 'New' },
              { children: 'Options' }
            ]
          }}
        >
          <Flex vertical gap={16}>
            <Card theme={CARD_THEME.tint}>
              <Flex justify="space-between" align="center" wrap="wrap" gap={16}>
                <Flex vertical gap={4}>
                  <Title level={4} style={{ margin: 0 }}>
                    {locale === 'en-US' ? 'Good afternoon, Lucy' : '下午好，Lucy'}
                  </Title>
                  <Text type="secondary">
                    {locale === 'en-US'
                      ? &#96;Locale ${locale} · module ${activeModule}. Language via userInfo.extra; module switch via menuHeader.&#96;
                      : &#96;当前语言 ${locale} · 子系统 ${activeModule}。语言组件经 userInfo.extra 传入，子系统切换经 menuHeader + ModuleSwitcher。&#96;}
                  </Text>
                </Flex>
                <Space wrap>
                  <Text type="secondary">Logo</Text>
                  <Segmented
                    size="small"
                    value={logoMode}
                    onChange={setLogoMode}
                    options={[
                      { label: '默认', value: 'default' },
                      { label: '不显示', value: 'empty' },
                      { label: '加载失败', value: 'broken' },
                      { label: 'JSX', value: 'jsx' }
                    ]}
                  />
                  <Text type="secondary">极简工具栏</Text>
                  <Switch checked={toolbarMinimal} onChange={setToolbarMinimal} />
                  <Tag color="processing" style={{ fontSize: 13, padding: '4px 12px' }}>
                    入职进度 {percent}%
                  </Tag>
                </Space>
              </Flex>
            </Card>

            <Card theme={CARD_THEME.glass} title="按钮圆角">
              <Flex vertical gap={12}>
                <Flex vertical gap={8}>
                  <Text type="secondary">Layout 内默认胶囊按钮</Text>
                  <Space wrap>
                    <Button type="primary">Primary</Button>
                    <Button>Default</Button>
                    <Button danger>Danger</Button>
                  </Space>
                </Flex>
                <Flex vertical gap={8}>
                  <Text type="secondary">
                    使用 <code>NO_CAPSULE_BTN_CLASS</code> 取消胶囊圆角
                  </Text>
                  <div className={NO_CAPSULE_BTN_CLASS}>
                    <Space wrap>
                      <Button type="primary">Primary</Button>
                      <Button>Default</Button>
                      <Button danger>Danger</Button>
                    </Space>
                  </div>
                </Flex>
              </Flex>
            </Card>

            <Row gutter={[12, 12]}>
              {STATS.map(stat => (
                <Col xs={12} md={6} key={stat.title}>
                  <Card theme={CARD_THEME.accent} color={stat.color} padding={16}>
                    <Statistic title={stat.title} value={stat.value} suffix={stat.suffix} valueStyle={{ color: stat.color, fontSize: 24 }} />
                  </Card>
                </Col>
              ))}
            </Row>

            <Card theme={CARD_THEME.glass} subtitle="新人入职 · Lucy" title="入职清单" extra={&#96;已完成 ${doneCount}/${ONBOARDING_STEPS.length}&#96;}>
              <Progress percent={percent} showInfo={false} size="small" strokeColor="var(--sl-primary)" />
              {ONBOARDING_STEPS.map((step, index) => (
                <Card
                  key={step.title}
                  theme={CARD_THEME.glass}
                  color={step.done ? DONE_COLOR : undefined}
                  hover={false}
                  padding="12px 16px"
                  prefix={step.done ? '✓' : index + 1}
                  title={step.title}
                  description={step.desc}
                  extra={step.done ? &#96;${step.date} 完成&#96; : &#96;${step.date} 截止&#96;}
                />
              ))}
            </Card>
          </Flex>
        </Page>
      </SystemLayout>
    </>
  );
};

render(<BaseExample />);

```

- Page 组件
- Page 组件的各种功能：返回按钮、自定义内容、仅头像 / 头像+操作、函数式子组件、加载状态、navbar/toolbar 控制、底部操作栏等；内容区加长，便于在手机预览中滚动查看导航栏胶囊态与底栏贴底
- _SystemLayout(@kne/current-lib_system-layout)[import * as _SystemLayout from "@kne/system-layout"],(@kne/current-lib_system-layout/dist/index.css),antd(antd)

```jsx
const { default: SystemLayout, Page, BarChartIcon, Card, CARD_THEME } = _SystemLayout;
const { useState } = React;
const { Segmented, Button, Flex, Descriptions, Empty } = antd;

const DEMO_AVATAR = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lucy';

const MODE_OPTIONS = [
  { label: '基础', value: 'basic' },
  { label: '返回', value: 'back' },
  { label: 'Extra', value: 'extra' },
  { label: '仅头像', value: 'avatarOnly' },
  { label: '头像+操作', value: 'avatarActions' },
  { label: '无头像', value: 'noAvatar' },
  { label: '无右侧', value: 'noRight' },
  { label: '无填充', value: 'noPadding' },
  { label: '函数式', value: 'function' },
  { label: '无导航', value: 'noNavbar' },
  { label: '无工具栏', value: 'noToolbar' },
  { label: '底栏', value: 'footer' }
];

const MODE_TIPS = {
  basic: '标准页面：标题栏 + 操作按钮组 + 内容区。',
  back: '已启用返回按钮（back），点击会调用 navigate(-1)。二级页左侧只有返回，移动端点右侧头像打开菜单。',
  extra: '已自定义 extra 内容；移动端仍会在右侧保留头像。',
  avatarOnly: '仅展示用户头像：无 buttonProps / extra，移动端右侧只有头像圆钮，点击打开菜单。',
  avatarActions: '头像 + 额外操作：buttonProps 收起到「更多」，与头像并排；滚动后可看胶囊态。',
  noAvatar: '无用户头像：userInfo 不传 avatar，移动端头像圆钮显示默认头像，仍可点击打开菜单。',
  noRight: '无右侧操作：不传 buttonProps / extra / avatar，移动端右侧仅保留默认头像圆钮。',
  noPadding: '已移除内容区内边距（noPadding），适合放置全屏地图、表格等。',
  function: '函数式子组件模式：Page 将渲染控制权交给 children 函数。',
  noNavbar: '已隐藏顶部导航栏（navbar=false）。',
  noToolbar: '已隐藏底部工具栏（toolbar=false）。',
  footer: 'Page.Footer 贴在内容列底部。移动端无 Toolbar 时贴住页面底边；有 Toolbar 时两者合并为同一行，点左侧圆钮展开导航、点右侧圆钮切回底栏，展开导航后滚动页面会自动切回底栏。'
};

const DEFAULT_BUTTON_PROPS = {
  showLength: 1,
  list: [{ type: 'primary', children: 'New' }, { children: 'Options' }, { children: 'Export' }]
};

const SCROLL_DEMO_ITEMS = [
  { title: '滚动观察点 1', tip: '继续向下滚动，观察顶部导航是否变为胶囊态' },
  { title: '滚动观察点 2', tip: '超过导航高度后，标题栏应收成毛玻璃胶囊' },
  { title: '滚动观察点 3', tip: '右侧操作区（更多 + 头像）也应出现悬浮胶囊' },
  { title: '滚动观察点 4', tip: '回顶后导航应恢复常态白底样式' },
  { title: '滚动观察点 5', tip: '可切换「仅头像 / 头像+操作」，对比右侧胶囊内容' },
  { title: '滚动观察点 6', tip: '手机预览下请在设备框内滚动，而不是滚动外层文档' },
  { title: '滚动观察点 7', tip: '胶囊态按钮为 link 样式，常态不强制改写按钮外观' },
  { title: '滚动观察点 8', tip: '内容足够长即可反复验证固定与收缩效果' }
];

const ModeSwitcher = ({ mode, setMode }) => (
  <Flex wrap gap={8} role="radiogroup" aria-label="演示模式">
    {MODE_OPTIONS.map(option => (
      <Button key={option.value} size="small" role="radio" aria-checked={mode === option.value} type={mode === option.value ? 'primary' : 'default'} onClick={() => setMode(option.value)}>
        {option.label}
      </Button>
    ))}
  </Flex>
);

const menu = {
  base: '/SystemLayout',
  items: [
    { path: '/', label: 'Onboarding', toolbar: true, icon: ({ active }) => (active ? 'home' : 'home_line') },
    { group: 'HIRING', path: '/hiring', label: 'Hiring Hub', toolbar: true, icon: 'icon-assignment_ind' },
    { group: 'PEOPLE', path: '/people', label: 'Management', toolbar: true, icon: <BarChartIcon /> }
  ]
};

const FunctionParams = () => (
  <Descriptions
    column={1}
    size="small"
    bordered
    items={[
      { key: 'navbar', label: 'navbar', children: '导航栏元素' },
      { key: 'className', label: 'className', children: '内容区类名（含 noPadding 等）' },
      { key: 'render', label: 'render', children: '标准渲染函数，用于包裹自定义内容' },
      { key: 'pageLoading', label: 'pageLoading', children: '加载状态元素（含骨架屏）' }
    ]}
  />
);

const ScrollDemoList = () => (
  <Flex vertical gap={12}>
    <Card theme={CARD_THEME.tint} title="滚动演示" description="在手机模式下向下滚动本页，可查看导航栏从常态切换为固定胶囊态的效果。" />
    {SCROLL_DEMO_ITEMS.map((item, index) => (
      <Card key={item.title} theme={CARD_THEME.solid} subtitle={&#96;观察点 ${index + 1}&#96;} title={item.title} description={item.tip}>
        <div style={{ height: 48, borderRadius: 8, background: 'var(--sl-primary-1)' }} />
      </Card>
    ))}
  </Flex>
);

const resolveButtonProps = mode => {
  if (mode === 'avatarOnly' || mode === 'extra' || mode === 'noRight') {
    return undefined;
  }
  if (mode === 'avatarActions' || mode === 'noAvatar') {
    return {
      showLength: 1,
      list: [{ type: 'primary', children: '新建' }, { children: '导入' }, { children: '导出' }]
    };
  }
  return DEFAULT_BUTTON_PROPS;
};

const BaseExample = () => {
  const [mode, setMode] = useState('basic');
  const [loading, setLoading] = useState(false);
  const [footerToolbar, setFooterToolbar] = useState(true);
  const buttonProps = resolveButtonProps(mode);
  const userInfo = mode === 'noAvatar' || mode === 'noRight' ? { name: 'Lucy L', email: 'lucy@company.com' } : { name: 'Lucy L', email: 'lucy@company.com', avatar: DEMO_AVATAR };

  return (
    <SystemLayout userInfo={userInfo} menu={menu}>
      <Page
        title="Page 组件演示"
        back={mode === 'back'}
        extra={
          mode === 'extra' ? (
            <Button size="small" type="primary">
              自定义操作
            </Button>
          ) : null
        }
        noPadding={mode === 'noPadding'}
        navbar={mode !== 'noNavbar'}
        toolbar={mode === 'noToolbar' ? false : mode === 'footer' ? footerToolbar : true}
        buttonProps={buttonProps}
      >
        {mode === 'function' ? (
          ({ render, pageLoading }) => {
            if (loading) {
              return pageLoading;
            }
            return render({
              children: (
                <Flex vertical gap={16}>
                  <ModeSwitcher mode={mode} setMode={setMode} />
                  <Card theme={CARD_THEME.tint} description={MODE_TIPS.function} />
                  <Card theme={CARD_THEME.glass} padding={16} title="children 函数参数">
                    <FunctionParams />
                  </Card>
                  <Button
                    type="primary"
                    loading={loading}
                    onClick={() => {
                      setLoading(true);
                      setTimeout(() => setLoading(false), 2000);
                    }}
                  >
                    模拟加载（展示骨架屏）
                  </Button>
                  <ScrollDemoList />
                </Flex>
              )
            });
          }
        ) : (
          <>
            <Flex vertical gap={16}>
              <ModeSwitcher mode={mode} setMode={setMode} />
              {mode === 'footer' ? (
                <Segmented
                  block
                  value={footerToolbar ? 'withToolbar' : 'withoutToolbar'}
                  onChange={value => setFooterToolbar(value === 'withToolbar')}
                  options={[
                    { label: '有 Toolbar', value: 'withToolbar' },
                    { label: '无 Toolbar', value: 'withoutToolbar' }
                  ]}
                />
              ) : null}
              {mode === 'noPadding' ? (
                <Flex vertical gap={12}>
                  <Flex align="center" justify="center" style={{ background: 'var(--sl-field-bg)', height: 300 }}>
                    <Empty description="无内边距内容区（noPadding）" />
                  </Flex>
                  <ScrollDemoList />
                </Flex>
              ) : (
                <>
                  <Card theme={CARD_THEME.tint} description={MODE_TIPS[mode]} />
                  <Card theme={CARD_THEME.glass} padding={16}>
                    <Descriptions
                      column={1}
                      size="small"
                      items={[
                        { key: 'mode', label: '当前模式', children: mode },
                        {
                          key: 'avatar',
                          label: '头像',
                          children: mode === 'avatarOnly' ? '仅头像，无额外操作' : mode === 'avatarActions' ? '头像 + 更多操作' : mode === 'noAvatar' ? '无头像，仅更多操作' : mode === 'noRight' ? '无右侧操作与头像' : '跟随当前模式'
                        },
                        { key: 'desc', label: '说明', children: 'Page 提供标题栏、返回按钮、操作按钮组与自定义内容。' },
                        { key: 'mobile', label: '移动端', children: '标题栏固定在顶部，向下滚动时收缩为胶囊样式。' }
                      ]}
                    />
                  </Card>
                  <ScrollDemoList />
                </>
              )}
            </Flex>
            {mode === 'footer' ? (
              <Page.Footer>
                <Button>取消</Button>
                <Button type="primary">提交</Button>
              </Page.Footer>
            ) : null}
          </>
        )}
      </Page>
    </SystemLayout>
  );
};

render(<BaseExample />);

```

- AI 对话框
- 桌面端 AI 招聘助手示例：通过左侧菜单底部入口唤起，支持小窗口（small）与内嵌面板（inner）两种形态。对话框内实现了完整的聊天交互——消息列表、快捷提问、模拟应答，贴近简历筛选、面试安排、JD 生成、Offer 评估等真实招聘业务场景
- _SystemLayout(@kne/current-lib_system-layout)[import * as _SystemLayout from "@kne/system-layout"],(@kne/current-lib_system-layout/dist/index.css),antd(antd)

```jsx
const { default: SystemLayout, Page, BarChartIcon, Card, CARD_THEME } = _SystemLayout;
const { useState, useRef, useEffect } = React;
const { Flex, Input, Button, Avatar, Tag, Typography, Spin } = antd;
const { Text, Paragraph } = Typography;

const BUBBLE_STYLE = { maxWidth: '80%', whiteSpace: 'pre-wrap', wordBreak: 'break-word' };
const AI_AVATAR_STYLE = { background: 'var(--sl-primary)', flex: '0 0 auto' };

// 对话气泡：AI 用致密玻璃，用户用主色染色玻璃
const Bubble = ({ role, children }) => (
  <Card theme={role === 'user' ? CARD_THEME.tint : CARD_THEME.solid} padding="8px 12px" radius={12} hover={false} style={BUBBLE_STYLE}>
    {children}
  </Card>
);

// 模拟招聘助手的知识库应答：根据关键字返回贴近业务的回复
const answerByKeyword = question => {
  const text = question.toLowerCase();
  if (text.includes('简历') || text.includes('筛选')) {
    return '已为「高级前端工程师」筛选出 3 位高匹配候选人：\n1. 王伟 · 6 年经验 · React/TypeScript · 匹配度 92%\n2. 李静 · 5 年经验 · Vue/Node.js · 匹配度 87%\n3. 张磊 · 4 年经验 · React/微前端 · 匹配度 85%\n是否需要我自动发送面试邀约？';
  }
  if (text.includes('面试') || text.includes('安排') || text.includes('邀约')) {
    return '我可以协助安排面试。候选人王伟本周可预约的时间为：\n· 周三 14:00-15:00\n· 周四 10:00-11:00\n面试官张总监周三下午有空，建议约在周三 14:00，是否确认发送日程邀请？';
  }
  if (text.includes('jd') || text.includes('职位') || text.includes('描述')) {
    return '已根据「产品部-高级产品经理」生成 JD 草稿：\n【岗位职责】负责 B 端产品全生命周期管理，主导需求调研与方案设计；\n【任职要求】5 年以上 B 端产品经验，熟悉 SaaS 业务，具备良好的数据分析能力。\n需要我一键同步到招聘渠道吗？';
  }
  if (text.includes('offer') || text.includes('薪资')) {
    return '根据候选人当前薪资（月薪 28K）与我司薪酬带宽，建议 Offer 方案：\n· 月薪 32K × 15 薪\n· 签字费 20K\n该方案在同级别薪酬 P60 分位，具备竞争力。是否生成 Offer 审批单？';
  }
  return '我是招聘助手小 K，可以帮你筛选简历、安排面试、生成 JD、评估 Offer。你可以试着问我「帮我筛选前端简历」或「安排王伟的面试」。';
};

// 快捷提问，模拟真实招聘场景中的高频操作
const QUICK_PROMPTS = ['帮我筛选高级前端工程师的简历', '安排候选人王伟的面试', '生成产品经理的 JD', '评估王伟的 Offer 薪资'];

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content: '你好，我是招聘助手小 K 👋\n本周你有 3 个职位在招、8 份简历待筛选。需要我帮你做点什么吗？'
    }
  ]);
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading]);

  const send = question => {
    const content = (question ?? value).trim();
    if (!content || loading) {
      return;
    }
    setMessages(prev => [...prev, { role: 'user', content }]);
    setValue('');
    setLoading(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', content: answerByKeyword(content) }]);
      setLoading(false);
    }, 800);
  };

  return (
    <Flex vertical style={{ height: '100%' }}>
      <div ref={listRef} style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '12px 16px' }}>
        <Flex vertical gap={16}>
          {messages.map((msg, index) => (
            <Flex key={index} gap={8} align="flex-start" justify={msg.role === 'user' ? 'flex-end' : 'flex-start'}>
              {msg.role === 'ai' && <Avatar style={AI_AVATAR_STYLE}>K</Avatar>}
              <Bubble role={msg.role}>{msg.content}</Bubble>
              {msg.role === 'user' && <Avatar style={{ flex: '0 0 auto' }}>我</Avatar>}
            </Flex>
          ))}
          {loading && (
            <Flex gap={8} align="center">
              <Avatar style={AI_AVATAR_STYLE}>K</Avatar>
              <Bubble role="ai">
                <Spin size="small" /> <Text type="secondary">小 K 正在思考…</Text>
              </Bubble>
            </Flex>
          )}
        </Flex>
      </div>

      <Flex vertical gap={10} style={{ flex: '0 0 auto', padding: '8px 16px 12px' }}>
        <Flex wrap="wrap" gap={8}>
          {QUICK_PROMPTS.map(prompt => (
            <Tag
              key={prompt}
              color="blue"
              style={{ cursor: 'pointer', margin: 0, padding: '2px 10px', borderRadius: 12 }}
              onClick={() => send(prompt)}
            >
              {prompt}
            </Tag>
          ))}
        </Flex>

        <Flex gap={8}>
          <Input.TextArea
            value={value}
            onChange={e => setValue(e.target.value)}
            autoSize={{ minRows: 1, maxRows: 3 }}
            placeholder="输入你的问题，回车发送…"
            onPressEnter={e => {
              e.preventDefault();
              send();
            }}
          />
          <Button type="primary" loading={loading} onClick={() => send()}>
            发送
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
};

const menu = {
  base: '/SystemLayout',
  items: [
    { path: '/', label: 'Onboarding', toolbar: true, icon: ({ active }) => (active ? 'home' : 'home_line') },
    { group: 'HIRING', path: '/hiring', label: 'Hiring Hub', toolbar: true, icon: 'icon-assignment_ind' },
    { group: 'HIRING', path: '/hiring/application', label: 'Application List', icon: 'icon-assignment' },
    { group: 'PEOPLE', path: '/people', label: 'Management', toolbar: true, icon: <BarChartIcon /> }
  ]
};

const BaseExample = () => {
  return (
    <SystemLayout
      userInfo={{ name: 'Lucy L', email: 'lucy@company.com' }}
      menu={menu}
      aiDialog={{
        title: '招聘助手 · 小 K',
        content: <AIAssistant />
      }}
    >
      <Page title="AI 招聘助手">
        <Flex vertical gap={16}>
          <Card
            theme={CARD_THEME.tint}
            title="如何唤起招聘助手"
            description={
              <span>
                <b>桌面端</b>：点击左侧菜单<b>底部的 AI 入口图标</b>，对话框支持两种形态：
                <br />· <b>小窗口（small）</b>：悬浮在左下角，不遮挡主内容；
                <br />· <b>内嵌面板（inner）</b>：点击小窗口右上角的展开图标，助手会嵌入到页面左侧，与内容并排展示。
                <br />
                <b>移动端</b>：点击右下角<b>可拖动的悬浮按钮</b>（可自由拖拽调整位置），以全屏形式展示对话框。
              </span>
            }
          />
          <Card theme={CARD_THEME.glass} title="招聘助手能做什么">
            <Flex vertical gap={12}>
              <Paragraph style={{ margin: 0 }}>
                招聘助手小 K 内置在布局中，可在任意页面随时调用，帮助 HR 高效处理日常招聘工作：
              </Paragraph>
              <Flex vertical gap={8}>
                <Text>· 智能筛选简历，按岗位匹配度排序推荐候选人</Text>
                <Text>· 协调面试官与候选人的空闲时间，一键发送日程邀约</Text>
                <Text>· 根据部门和职级自动生成岗位 JD 草稿</Text>
                <Text>· 结合薪酬带宽评估 Offer 方案，生成审批单</Text>
              </Flex>
              <Text type="secondary">提示：在对话框中试着输入「帮我筛选前端简历」或点击快捷提问标签。</Text>
            </Flex>
          </Card>
        </Flex>
      </Page>
    </SystemLayout>
  );
};

render(<BaseExample />);

```

- 滚动加载
- 结合 @kne/scroll-loader 在 Page 内实现整页下拉无限加载：候选人列表随页面滚动到底部自动加载下一页，支持关键字搜索与阶段筛选，并根据 useIsMobile 响应式切换布局——移动端整行显示，PC 端使用 antd Masonry 瀑布流多列展示（卡片高度不统一）
- _SystemLayout(@kne/current-lib_system-layout)[import * as _SystemLayout from "@kne/system-layout"],(@kne/current-lib_system-layout/dist/index.css),_ScrollLoader(@kne/scroll-loader)[import * as _ScrollLoader from "@kne/scroll-loader"],(@kne/scroll-loader/dist/index.css),antd(antd)

```jsx
const { default: SystemLayout, Page, useIsMobile, BarChartIcon, Card, CARD_THEME } = _SystemLayout;
const { FetchScrollLoader } = _ScrollLoader;
const { Flex, Avatar, Tag, Typography, Input, Select, Progress, Empty, Divider, Masonry } = antd;
const { useState } = React;
const { Text } = Typography;

const STAGES = [
  { value: 'screening', label: '简历筛选', color: 'default' },
  { value: 'interview', label: '面试中', color: 'processing' },
  { value: 'offer', label: '已发 Offer', color: 'success' },
  { value: 'rejected', label: '未通过', color: 'error' }
];

const POSITIONS = [
  { title: '高级前端工程师', dept: '技术部' },
  { title: '产品经理', dept: '产品部' },
  { title: 'UI/UX 设计师', dept: '设计部' },
  { title: '数据分析师', dept: '数据部' },
  { title: '增长运营专员', dept: '运营部' }
];

const FIRST_NAMES = ['伟', '芳', '娜', '秀英', '敏', '静', '强', '磊', '洋', '艳', '勇', '军', '杰', '娟', '涛', '明'];
const SURNAMES = ['王', '李', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '马', '朱', '胡', '林'];

const AVATAR_COLORS = ['#1677ff', '#52c41a', '#faad14', '#eb2f96', '#722ed1', '#13c2c2'];

const SKILLS = ['React', 'Vue', 'TypeScript', 'Node.js', 'Figma', '数据分析', 'Python', '项目管理', 'SQL', '增长策略', 'A/B 测试', 'UI 设计'];

// 长度不一的自我介绍，用于制造瀑布流所需的高度差异
const BIOS = [
  '专注体验设计，擅长从 0 到 1 搭建产品。',
  '有丰富的团队协作经验，能够快速融入并推动项目落地，善于在复杂需求中拆解优先级、平衡各方诉求并持续交付高质量成果。',
  '注重数据驱动决策。',
  '热爱技术钻研，长期关注前沿趋势，乐于分享与沉淀方法论，希望在更大的舞台上创造价值，同时帮助团队成员共同成长。',
  ''
];

// 模拟候选人列表接口：支持关键字搜索与阶段筛选，返回分页数据
const mockCandidateList = ({ data = {} }) => {
  const { currentPage = 1, perPage = 12, keyword, stage } = data;
  return new Promise(resolve => {
    const allCandidates = Array.from({ length: 128 }, (_, i) => {
      const position = POSITIONS[i % POSITIONS.length];
      const stageInfo = STAGES[i % STAGES.length];
      return {
        id: i + 1,
        name: &#96;${SURNAMES[i % SURNAMES.length]}${FIRST_NAMES[(i * 3) % FIRST_NAMES.length]}&#96;,
        position: position.title,
        department: position.dept,
        stage: stageInfo.value,
        matchScore: 60 + ((i * 7) % 40),
        experience: 1 + (i % 12),
        location: ['北京', '上海', '深圳', '杭州', '广州', '成都'][i % 6],
        appliedAt: &#96;2024-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}&#96;,
        skills: SKILLS.slice((i * 2) % SKILLS.length, ((i * 2) % SKILLS.length) + 2 + (i % 4)),
        bio: BIOS[i % BIOS.length]
      };
    });

    let filtered = allCandidates;
    if (keyword) {
      filtered = filtered.filter(item => item.name.includes(keyword) || item.position.includes(keyword));
    }
    if (stage) {
      filtered = filtered.filter(item => item.stage === stage);
    }

    const start = (currentPage - 1) * perPage;
    const pageData = filtered.slice(start, start + perPage);

    setTimeout(() => {
      resolve({ totalCount: filtered.length, pageData });
    }, 700);
  });
};

const getStageInfo = value => STAGES.find(item => item.value === value) || STAGES[0];

const getScoreColor = score => (score >= 90 ? '#52c41a' : score >= 75 ? '#1677ff' : '#faad14');

// 移动端：整行横向布局（头像 + 信息 + 匹配度）
const CandidateRow = ({ item }) => {
  const stageInfo = getStageInfo(item.stage);
  return (
    <Card theme={CARD_THEME.solid}>
    <Flex align="center" gap={16}>
      <Avatar size={48} style={{ backgroundColor: AVATAR_COLORS[item.id % AVATAR_COLORS.length], flex: 'none' }}>
        {item.name.slice(0, 1)}
      </Avatar>
      <Flex vertical gap={6} flex={1} style={{ minWidth: 0 }}>
        <Flex align="center" gap={8} wrap="wrap">
          <Text strong style={{ fontSize: 15 }}>
            {item.name}
          </Text>
          <Tag color={stageInfo.color}>{stageInfo.label}</Tag>
        </Flex>
        <Flex align="center" gap={8} wrap="wrap">
          <Text type="secondary" style={{ fontSize: 13 }}>
            {item.position}
          </Text>
          <Divider type="vertical" style={{ margin: 0 }} />
          <Text type="secondary" style={{ fontSize: 13 }}>
            {item.department}
          </Text>
          <Divider type="vertical" style={{ margin: 0 }} />
          <Text type="secondary" style={{ fontSize: 13 }}>
            {item.location} · {item.experience} 年经验
          </Text>
        </Flex>
        <Text type="secondary" style={{ fontSize: 12 }}>
          投递于 {item.appliedAt}
        </Text>
      </Flex>
      <Flex vertical align="center" gap={4} style={{ flex: 'none', width: 96 }}>
        <Progress
          type="circle"
          size={52}
          percent={item.matchScore}
          strokeColor={getScoreColor(item.matchScore)}
          format={percent => &#96;${percent}&#96;}
        />
        <Text type="secondary" style={{ fontSize: 12 }}>
          匹配度
        </Text>
      </Flex>
    </Flex>
    </Card>
  );
};

// PC 端：卡片纵向布局，用于瀑布流展示（内容长度不一，高度自然不统一）
const CandidateCard = ({ item }) => {
  const stageInfo = getStageInfo(item.stage);
  return (
    <Card theme={CARD_THEME.solid}>
    <Flex vertical gap={12}>
      <Flex align="center" gap={12}>
        <Avatar size={44} style={{ backgroundColor: AVATAR_COLORS[item.id % AVATAR_COLORS.length], flex: 'none' }}>
          {item.name.slice(0, 1)}
        </Avatar>
        <Flex vertical gap={4} flex={1} style={{ minWidth: 0 }}>
          <Text strong ellipsis style={{ fontSize: 15 }}>
            {item.name}
          </Text>
          <Tag color={stageInfo.color} style={{ margin: 0, width: 'fit-content' }}>
            {stageInfo.label}
          </Tag>
        </Flex>
        <Progress
          type="circle"
          size={48}
          percent={item.matchScore}
          strokeColor={getScoreColor(item.matchScore)}
          format={percent => &#96;${percent}&#96;}
        />
      </Flex>
      <Flex vertical gap={4}>
        <Text type="secondary" ellipsis style={{ fontSize: 13 }}>
          {item.position} · {item.department}
        </Text>
        <Text type="secondary" style={{ fontSize: 13 }}>
          {item.location} · {item.experience} 年经验
        </Text>
        <Text type="secondary" style={{ fontSize: 12 }}>
          投递于 {item.appliedAt}
        </Text>
      </Flex>
      {item.bio ? (
        <Text style={{ fontSize: 13 }}>{item.bio}</Text>
      ) : null}
      <Flex gap={6} wrap="wrap">
        {item.skills.map(skill => (
          <Tag key={skill} style={{ margin: 0 }}>
            {skill}
          </Tag>
        ))}
      </Flex>
    </Flex>
    </Card>
  );
};

const menu = {
  base: '/SystemLayout',
  items: [
    { path: '/', label: 'Onboarding', toolbar: true, icon: ({ active }) => (active ? 'home' : 'home_line') },
    { group: 'HIRING', path: '/hiring', label: 'Hiring Hub', toolbar: true, icon: 'icon-assignment_ind' },
    { group: 'HIRING', path: '/hiring/application', label: 'Application List', toolbar: true, icon: 'icon-assignment' },
    { group: 'PEOPLE', path: '/people', label: 'Management', toolbar: true, icon: <BarChartIcon /> }
  ]
};

const BaseExample = () => {
  const isMobile = useIsMobile();
  const [keyword, setKeyword] = useState('');
  const [stage, setStage] = useState(undefined);

  return (
    <SystemLayout userInfo={{ name: 'Lucy L', email: 'lucy@company.com' }} menu={menu}>
      <Page title="候选人列表">
        <FetchScrollLoader
          useSimpleBar={false}
          api={{ loader: mockCandidateList }}
          searchProps={{ keyword, stage }}
          getSearchProps={props => {
            const result = {};
            if (props.keyword) result.keyword = props.keyword;
            if (props.stage) result.stage = props.stage;
            return result;
          }}
          pagination={{ paramsType: 'data', current: 'currentPage', pageSizeName: 'perPage', pageSize: 12 }}
          completeTips="— 已加载全部候选人 —"
          render={({ fetchApi, children }) => (
            <Flex vertical gap={16}>
              <Card theme={CARD_THEME.glass} padding={12} hover={false}>
                <Flex justify="space-between" align="center" wrap="wrap" gap={12}>
                  <Flex gap={12} align="center" wrap="wrap">
                    <Input.Search
                      placeholder="搜索姓名或职位"
                      allowClear
                      onSearch={setKeyword}
                      style={{ width: 220 }}
                    />
                    <Select
                      placeholder="按阶段筛选"
                      allowClear
                      value={stage}
                      onChange={setStage}
                      style={{ width: 140 }}
                      options={STAGES.map(({ value, label }) => ({ value, label }))}
                    />
                  </Flex>
                  <Text type="secondary">共 {fetchApi.data.totalCount} 位候选人</Text>
                </Flex>
              </Card>
              {children}
            </Flex>
          )}
        >
          {({ list }) => {
            if (!list || list.length === 0) {
              return (
                <Flex justify="center" style={{ padding: 48 }}>
                  <Empty description="没有符合条件的候选人" />
                </Flex>
              );
            }
            if (isMobile) {
              return (
                <Flex vertical gap={12}>
                  {list.map(item => (
                    <CandidateRow key={item.id} item={item} />
                  ))}
                </Flex>
              );
            }
            return (
              <Masonry
                columns={{ xs: 1, sm: 2, lg: 3, xxl: 4 }}
                gutter={12}
                items={list.map(item => ({ key: item.id, data: item }))}
                itemRender={({ data }) => <CandidateCard item={data} />}
              />
            );
          }}
        </FetchScrollLoader>
      </Page>
    </SystemLayout>
  );
};

render(<BaseExample />);

```

- 表格列表页
- 在 SystemLayout + Page 中接入 @kne/table-page：用 useScrollElement 绑定页面滚动实现 sticky 表头，覆盖 TablePage 自带的 tab / filter / search、分页、排序与批量操作；filter 演示 @kne/react-filter 全部字段类型：输入、数字区间、日期 / 日期范围 / 类型日期范围、SuperSelect 列表 / 树 / 表格 / 级联（id/name 数据用 filterInterceptors 转换）与职能 / 行业 / 城市业务选择器，均可真实过滤模拟数据；首页仅第一行操作 disabled，便于对比验收 layout 下 link 禁用无灰底
- _SystemLayout(@kne/current-lib_system-layout)[import * as _SystemLayout from "@kne/system-layout"],(@kne/current-lib_system-layout/dist/index.css),_TablePage(@kne/table-page)[import * as _TablePage from "@kne/table-page"],(@kne/table-page/dist/index.css),_ReactFilter(@kne/react-filter)[import * as _ReactFilter from "@kne/react-filter"],(@kne/react-filter/dist/index.css),antd(antd)

```jsx
const { default: SystemLayout, Page, useScrollElement, useIsMobile, BarChartIcon, Card, CARD_THEME } = _SystemLayout;
const { default: TablePage, Table } = _TablePage;
const { fields, filterInterceptors } = _ReactFilter;
const {
  InputFilterItem,
  NumberRangeFilterItem,
  DatePickerFilterItem,
  DateRangePickerFilterItem,
  TypeDateRangePickerFilterItem,
  SuperSelectFilterItem,
  SelectTreeFilterItem,
  SelectTableListFilterItem,
  SelectCascaderFilterItem,
  SelectFunctionFilterItem,
  SelectIndustryFilterItem,
  SelectAddressFilterItem
} = fields;
const { Flex, Tag, message, Button } = antd;
const { useMemo } = React;

const TOTAL = 96;
const PAGE_HEADER_HEIGHT = 48;

const STAGES = [
  { value: 'screening', label: '简历筛选', color: 'default' },
  { value: 'interview', label: '面试中', color: 'processing' },
  { value: 'offer', label: '已发 Offer', color: 'success' },
  { value: 'rejected', label: '未通过', color: 'error' }
];

const DEPARTMENTS = ['技术部', '产品部', '设计部', '数据部', '运营部'];

// functionCode 取自 @kne/super-select-plus 内置职能数据，供职能筛选按编码前缀匹配
const POSITIONS = [
  { title: '高级前端工程师', dept: '技术部', functionCode: '003006041' },
  { title: '产品经理', dept: '产品部', functionCode: '002002010' },
  { title: 'UI/UX 设计师', dept: '设计部', functionCode: '004013123' },
  { title: '数据分析师', dept: '数据部', functionCode: '003009074' },
  { title: '增长运营专员', dept: '运营部', functionCode: '005020172' }
];

// 城市 / 行业编码同样取自 @kne/super-select-plus 内置数据
const CITIES = [
  { name: '北京', code: '010' },
  { name: '上海', code: '020' },
  { name: '深圳', code: '050090' },
  { name: '杭州', code: '070020' },
  { name: '广州', code: '050020' },
  { name: '成都', code: '280020' }
];

const INDUSTRY_CODES = ['001001', '001003', '004', '015', '001002'];

const ORG_TREE = [
  { id: 'rd-center', parentId: null, name: '研发中心' },
  { id: '技术部', parentId: 'rd-center', name: '技术部' },
  { id: '数据部', parentId: 'rd-center', name: '数据部' },
  { id: 'product-center', parentId: null, name: '产品中心' },
  { id: '产品部', parentId: 'product-center', name: '产品部' },
  { id: '设计部', parentId: 'product-center', name: '设计部' },
  { id: 'ops-center', parentId: null, name: '运营中心' },
  { id: '运营部', parentId: 'ops-center', name: '运营部' }
];

const RECRUITERS = [
  { id: 'hr1', name: '赵一鸣', team: '技术招聘组', phone: '13900000001' },
  { id: 'hr2', name: '孙嘉怡', team: '产品设计招聘组', phone: '13900000002' },
  { id: 'hr3', name: '周子涵', team: '综合招聘组', phone: '13900000003' },
  { id: 'hr4', name: '吴思远', team: '校园招聘组', phone: '13900000004' }
];

const RECRUITER_COLUMNS = [
  { name: 'name', title: '姓名', span: 8 },
  { name: 'team', title: '所属小组', span: 16 }
];

const EDUCATION_TREE = [
  {
    id: 'bachelor',
    name: '本科',
    children: [
      { id: 'bachelor-985', name: '985 院校' },
      { id: 'bachelor-211', name: '211 院校' },
      { id: 'bachelor-normal', name: '普通院校' }
    ]
  },
  {
    id: 'master',
    name: '硕士',
    children: [
      { id: 'master-985', name: '985 院校' },
      { id: 'master-overseas', name: '海外院校' }
    ]
  },
  { id: 'phd', name: '博士' }
];

const EDUCATION_LEAVES = EDUCATION_TREE.flatMap(item =>
  (item.children || [item]).map(child => ({ id: child.id, label: item.children ? &#96;${item.name} · ${child.name}&#96; : item.name }))
);

const FIRST_NAMES = ['伟', '芳', '娜', '秀英', '敏', '静', '强', '磊', '洋', '艳', '勇', '军', '杰', '娟', '涛', '明'];
const SURNAMES = ['王', '李', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '马', '朱', '胡', '林'];

const stageMap = Object.fromEntries(
  STAGES.map(({ value, label, color }) => [value, { type: color === 'default' ? 'default' : color, text: label }])
);

const stageOptions = STAGES.map(({ value, label }) => ({ value, label }));
const departmentOptions = DEPARTMENTS.map(item => ({ value: item, label: item }));

const formatDate = date => &#96;${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}&#96;;

const buildCandidate = index => {
  const position = POSITIONS[index % POSITIONS.length];
  const stage = STAGES[index % STAGES.length];
  const city = CITIES[index % CITIES.length];
  const education = EDUCATION_LEAVES[index % EDUCATION_LEAVES.length];
  return {
    id: &#96;CAND${String(index + 1).padStart(4, '0')}&#96;,
    name: &#96;${SURNAMES[index % SURNAMES.length]}${FIRST_NAMES[(index * 3) % FIRST_NAMES.length]}&#96;,
    position: position.title,
    department: position.dept,
    stage: stage.value,
    matchScore: 60 + ((index * 7) % 40),
    experience: 1 + (index % 12),
    location: city.name,
    cityCode: city.code,
    functionCode: position.functionCode,
    industryCode: INDUSTRY_CODES[index % INDUSTRY_CODES.length],
    recruiter: RECRUITERS[index % RECRUITERS.length].id,
    recruiterName: RECRUITERS[index % RECRUITERS.length].name,
    education: education.id,
    educationLabel: education.label,
    lastContactAt: formatDate(new Date(Date.now() - ((index * 5) % 120) * 24 * 3600 * 1000)),
    // 仅第一行用于禁用态验收，排到列表最前便于对照
    appliedAt: index === 0 ? '2024-12-31' : &#96;2024-${String((index % 12) + 1).padStart(2, '0')}-${String((index % 28) + 1).padStart(2, '0')}&#96;,
    phone: &#96;138${String(index).padStart(8, '0')}&#96;,
    email: &#96;candidate${index + 1}@mail.com&#96;,
    opsDisabled: index === 0
  };
};

const normalizeFilterValue = value => {
  if (value == null) {
    return value;
  }
  return Array.isArray(value) ? value[0] : value;
};

const toList = value => (value == null ? [] : Array.isArray(value) ? value : [value]).filter(item => item != null && item !== '');

const filterByRange = (list, key, range) => {
  const [min, max] = toList(range).length ? range : [];
  if (min == null && max == null) {
    return list;
  }
  return list.filter(item => (min == null || item[key] >= min) && (max == null || item[key] <= max));
};

const filterByDateRange = (list, key, range) => {
  if (!Array.isArray(range) || !range[0] || !range[1]) {
    return list;
  }
  const [start, end] = range.map(item => formatDate(new Date(item)));
  return list.filter(item => item[key] >= start && item[key] <= end);
};

const filterByCodePrefix = (list, key, value) => {
  const codes = toList(value);
  if (!codes.length) {
    return list;
  }
  return list.filter(item => codes.some(code => String(item[key]).startsWith(code)));
};

const applyFilters = (list, data, requestParams) => {
  const params = Object.assign({}, requestParams?.data, data);
  let result = list;

  if (params.keyword) {
    const keyword = String(params.keyword).toLowerCase();
    result = result.filter(
      item => item.name.includes(params.keyword) || item.position.toLowerCase().includes(keyword) || item.id.toLowerCase().includes(keyword)
    );
  }

  const stage = normalizeFilterValue(params.stage);
  if (stage) {
    result = result.filter(item => item.stage === stage);
  }

  const departments = toList(params.department);
  if (departments.length) {
    result = result.filter(item => departments.includes(item.department));
  }

  // 选中中心节点时包含其下所有部门
  const orgIds = toList(params.org);
  if (orgIds.length) {
    const deptSet = new Set(orgIds.flatMap(id => [id, ...ORG_TREE.filter(node => node.parentId === id).map(node => node.id)]));
    result = result.filter(item => deptSet.has(item.department));
  }

  const keywordName = normalizeFilterValue(params.name);
  if (keywordName) {
    result = result.filter(item => item.name.includes(keywordName));
  }

  result = filterByRange(result, 'matchScore', params.matchScore);
  result = filterByRange(result, 'experience', params.experience);
  result = filterByDateRange(result, 'appliedAt', params.appliedAt);
  result = filterByDateRange(result, 'lastContactAt', params.lastContactAt?.value);

  if (params.appliedMonth) {
    const month = formatDate(new Date(params.appliedMonth)).slice(0, 7);
    result = result.filter(item => item.appliedAt.startsWith(month));
  }

  const recruiters = toList(params.recruiter);
  if (recruiters.length) {
    result = result.filter(item => recruiters.includes(item.recruiter));
  }

  // 编码类筛选按前缀匹配，选父级节点也能命中子级
  result = filterByCodePrefix(result, 'education', params.education);
  result = filterByCodePrefix(result, 'cityCode', params.city);
  result = filterByCodePrefix(result, 'functionCode', params.function);
  result = filterByCodePrefix(result, 'industryCode', params.industry);

  return result;
};

const columns = [
  {
    name: 'id',
    title: '候选人编号',
    width: 140,
    min: 120,
    max: 200,
    fixed: 'left',
    renderType: 'main',
    primary: true,
    onClick: ({ item }) => {
      message.info(&#96;查看候选人：${item}&#96;);
    }
  },
  { name: 'name', title: '姓名', width: 100, min: 80, max: 140, renderType: 'main' },
  { name: 'position', title: '应聘职位', width: 160, min: 120, max: 220 },
  { name: 'department', title: '用人部门', width: 120, min: 100, max: 180 },
  {
    name: 'stage',
    title: '阶段',
    width: 110,
    renderType: 'status',
    getValueOf: item => stageMap[item.stage] || { type: 'default', text: item.stage }
  },
  {
    name: 'matchScore',
    title: '匹配度',
    width: 100,
    min: 80,
    max: 140,
    sort: true,
    render: value => &#96;${value}%&#96;
  },
  { name: 'experience', title: '经验', width: 90, render: value => &#96;${value} 年&#96; },
  { name: 'location', title: '城市', width: 90 },
  { name: 'educationLabel', title: '学历', width: 140 },
  { name: 'recruiterName', title: '招聘负责人', width: 110 },
  { name: 'appliedAt', title: '投递日期', width: 120, format: 'date', sort: true },
  { name: 'lastContactAt', title: '最近沟通', width: 120, format: 'date' },
  { name: 'phone', title: '手机号', width: 140, render: value => value.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3') },
  { name: 'email', title: '邮箱', width: 200, ellipsis: true, hidden: true },
  {
    name: 'options',
    title: '操作',
    renderType: 'options',
    fixed: 'right',
    width: 200,
    min: 160,
    max: 260,
    getValueOf: item => {
      // 仅禁用一行，便于对比验收 link 禁用无灰底
      const locked = !!item.opsDisabled;
      return [
        {
          children: '查看',
          disabled: locked,
          onClick: () => message.info(&#96;查看 ${item.name}&#96;)
        },
        {
          children: '安排面试',
          disabled: locked,
          onClick: () => message.success(&#96;已为 ${item.name} 安排面试&#96;)
        },
        {
          children: '淘汰',
          disabled: locked,
          onClick: () => message.warning(&#96;已淘汰 ${item.name}&#96;)
        }
      ];
    }
  }
];

const menu = {
  base: '/SystemLayout',
  items: [
    { path: '/', label: 'Onboarding', toolbar: true, icon: ({ active }) => (active ? 'home' : 'home_line') },
    { group: 'HIRING', path: '/hiring', label: 'Hiring Hub', toolbar: true, icon: 'icon-assignment_ind' },
    { group: 'HIRING', path: '/hiring/application', label: 'Application List', toolbar: true, icon: 'icon-assignment' },
    { group: 'PEOPLE', path: '/people', label: 'Management', toolbar: true, icon: <BarChartIcon /> }
  ]
};

const CandidateTable = () => {
  const getScrollElement = useScrollElement();
  const isMobile = useIsMobile();
  const tableRef = React.useRef();
  const allCandidates = useMemo(() => Array.from({ length: TOTAL }, (_, index) => buildCandidate(index)), []);
  const { selectedRows, getRowSelection } = Table.useSelectedRow({ rowKey: 'id' });
  const { sortRender, mobileSortToolbar } = Table.useSort({
    defaultSort: [{ name: 'appliedAt', sort: 'DESC' }],
    onSortChange: newSort => {
      tableRef.current?.reload({
        data: { currentPage: 1, sort: newSort }
      });
    }
  });

  return (
    <TablePage
      ref={tableRef}
      name="system-layout-candidate-table"
      sticky
      scrollTopInset={isMobile ? PAGE_HEADER_HEIGHT : 0}
      getScrollContainer={getScrollElement}
      scroll={{ x: 1800 }}
      size="large"
      renderMobile
      sortRender={sortRender}
      mobileSortToolbar={mobileSortToolbar}
      rowSelection={getRowSelection(allCandidates)}
      selectedRows={selectedRows}
      search={{ name: 'keyword', label: '关键词', placeholder: '搜索姓名/职位/编号', style: { width: 220 } }}
      tab={{
        name: 'stage',
        label: '阶段',
        list: stageOptions
      }}
      tabProps={{
        tabBarExtraContent: (
          <Button type="link" size="small" onClick={() => message.info('新建招聘需求')}>
            新建需求
          </Button>
        )
      }}
      filter={{
        list: [
          [
            {
              type: SuperSelectFilterItem,
              props: { name: 'department', label: '部门', allowSelectedAll: true, options: departmentOptions }
            },
            {
              type: SelectTreeFilterItem,
              props: {
                name: 'org',
                label: '组织架构',
                options: ORG_TREE,
                valueKey: 'id',
                labelKey: 'name',
                interceptor: filterInterceptors.multi
              }
            },
            { type: SelectAddressFilterItem, props: { name: 'city', label: '城市' } },
            { type: NumberRangeFilterItem, props: { name: 'matchScore', label: '匹配度', unit: '%', min: 0, max: 100 } }
          ],
          [
            { type: InputFilterItem, props: { name: 'name', label: '姓名' } },
            { type: DateRangePickerFilterItem, props: { name: 'appliedAt', label: '投递日期' } },
            { type: DatePickerFilterItem, props: { name: 'appliedMonth', label: '投递月份', picker: 'month' } },
            { type: TypeDateRangePickerFilterItem, props: { name: 'lastContactAt', label: '最近沟通' } }
          ],
          [
            {
              type: SelectTableListFilterItem,
              props: {
                name: 'recruiter',
                label: '招聘负责人',
                options: RECRUITERS,
                columns: RECRUITER_COLUMNS,
                valueKey: 'id',
                labelKey: 'name',
                interceptor: filterInterceptors.multi
              }
            },
            {
              type: SelectCascaderFilterItem,
              props: {
                name: 'education',
                label: '学历',
                options: EDUCATION_TREE,
                valueKey: 'id',
                labelKey: 'name',
                interceptor: filterInterceptors.multi
              }
            },
            { type: SelectFunctionFilterItem, props: { name: 'function', label: '职能', interceptor: filterInterceptors.multi } },
            { type: SelectIndustryFilterItem, props: { name: 'industry', label: '行业', interceptor: filterInterceptors.multi } },
            { type: NumberRangeFilterItem, props: { name: 'experience', label: '工作年限', unit: '年', min: 0 } }
          ]
        ],
        displayLine: 1
      }}
      batchActions={[
        {
          key: 'export',
          label: '批量导出',
          onClick: ({ selectedRowKeys }) => {
            message.info(&#96;正在导出 ${selectedRowKeys.length} 位候选人&#96;);
          }
        },
        {
          key: 'notify',
          label: '批量通知',
          onClick: ({ selectedRowKeys }) => {
            message.success(&#96;已通知 ${selectedRowKeys.length} 位候选人&#96;);
          }
        }
      ]}
      pagination={{
        open: true,
        pageSize: 10,
        cachePageSize: false,
        showSizeChanger: true,
        showQuickJumper: true,
        pageSizeOptions: ['10', '20', '50']
      }}
      dataFormat={data => ({
        list: data.pageData,
        total: data.totalCount,
        data
      })}
      loader={({ data, requestParams }) => {
        const currentPage = Number(data?.currentPage ?? requestParams?.data?.currentPage) || 1;
        const perPage = Number(data?.perPage ?? requestParams?.data?.perPage) || 10;
        const sortParams = data?.sort ?? requestParams?.data?.sort ?? [{ name: 'appliedAt', sort: 'DESC' }];
        const filtered = applyFilters(allCandidates, data, requestParams);
        const sorted = sortParams.length ? Table.sortDataSource(filtered, sortParams, columns) : filtered;
        const start = (currentPage - 1) * perPage;

        return new Promise(resolve => {
          setTimeout(() => {
            resolve({
              pageData: sorted.slice(start, start + perPage),
              totalCount: filtered.length
            });
          }, 400);
        });
      }}
      columns={columns}
    />
  );
};

const BaseExample = () => {
  return (
    <SystemLayout userInfo={{ name: 'Lucy L', email: 'lucy@company.com' }} menu={menu}>
      <Page
        title="候选人列表"
        buttonProps={{
          showLength: 1,
          list: [
            { type: 'primary', children: '新建候选人' },
            { children: '导入简历' }
          ]
        }}
      >
        <Flex vertical gap={12}>
          <Card
            theme={CARD_THEME.tint}
            title={
              <Flex gap={8} wrap="wrap" align="center">
                <Tag color="blue" style={{ margin: 0 }}>Layout 滚动</Tag>
                <Tag color="orange" style={{ margin: 0 }}>禁用操作</Tag>
              </Flex>
            }
            description={
              <>
                通过 <code>useScrollElement</code> 绑定 Layout 滚动容器；使用 TablePage 自带的 <code>tab</code> / <code>filter</code> /{' '}
                <code>search</code> 与分页。filter 覆盖输入、数字区间、日期 / 日期范围 / 类型日期范围、SuperSelect 列表 / 树 / 表格 / 级联，以及职能 / 行业 / 城市业务选择器，点「更多」查看全部。首页第一行操作禁用（其余正常），用于对比验收 link 禁用无灰底
              </>
            }
          />
          <CandidateTable />
        </Flex>
      </Page>
    </SystemLayout>
  );
};

render(<BaseExample />);

```

- 表单页
- 在 Page 中使用 components-core:FormInfo 搭建新员工入职表单：FormInfo 分组展示字段，移动端单列、PC 端两列；演示 SuperSelect 系列字段（SuperSelect / SuperSelectTree / SuperSelectUser / SuperSelectTableList）与 SuperSelectPlus 业务选择器（职能 / 行业 / 城市），手机预览下选择面板从底部弹出；useFormModal 打开独立表单弹窗录入紧急联系人并回填列表（需挂载 ModalContextHolder）；必填校验与 SubmitButton / CancelButton 放在 Page.Footer 中，移动端与 Toolbar 合并为同一行
- _SystemLayout(@kne/current-lib_system-layout)[import * as _SystemLayout from "@kne/system-layout"],(@kne/current-lib_system-layout/dist/index.css),_SuperSelectPlus(@kne/super-select-plus)[import * as _SuperSelectPlus from "@kne/super-select-plus"],(@kne/super-select/dist/index.css),(@kne/super-select-plus/dist/index.css),remoteLoader(@kne/remote-loader),antd(antd)

```jsx
const { default: SystemLayout, Page, BarChartIcon, Card, CARD_THEME, useIsMobile } = _SystemLayout;
const { createWithRemoteLoader } = remoteLoader;
const { SelectFunction, SelectIndustry, SelectAddress } = _SuperSelectPlus;
const { App, Flex, Button } = antd;
const { useState } = React;

const menu = {
  base: '/SystemLayout',
  items: [
    { path: '/', label: 'Onboarding', toolbar: true, icon: ({ active }) => (active ? 'home' : 'home_line') },
    { group: 'HIRING', path: '/hiring', label: 'Hiring Hub', toolbar: true, icon: 'icon-assignment_ind' },
    { group: 'PEOPLE', path: '/people', label: 'Management', toolbar: true, icon: <BarChartIcon /> }
  ]
};

const DEPARTMENT_OPTIONS = [
  { label: '产品部', value: 'product' },
  { label: '研发部', value: 'rd' },
  { label: '设计部', value: 'design' },
  { label: '人力资源部', value: 'hr' }
];

const PROBATION_OPTIONS = [
  { label: '无试用期', value: '0' },
  { label: '1 个月', value: '1' },
  { label: '3 个月', value: '3' },
  { label: '6 个月', value: '6' }
];

const SKILL_OPTIONS = ['React', 'Vue', 'Node.js', 'TypeScript', 'Go', 'Java', 'Python', 'Figma', '数据分析', '项目管理'].map(label => ({ label, value: label }));

const ORG_OPTIONS = [
  { value: 'hq', parentId: null, label: '集团总部' },
  { value: 'tech', parentId: 'hq', label: '技术中心' },
  { value: 'tech-fe', parentId: 'tech', label: '前端开发组' },
  { value: 'tech-be', parentId: 'tech', label: '后端开发组' },
  { value: 'tech-qa', parentId: 'tech', label: '质量保障组' },
  { value: 'product', parentId: 'hq', label: '产品中心' },
  { value: 'product-design', parentId: 'product', label: '产品设计组' },
  { value: 'product-pm', parentId: 'product', label: '项目管理组' },
  { value: 'hr', parentId: 'hq', label: '人力资源部' }
];

const USER_OPTIONS = [
  { value: 'u1', label: '王子豪', description: '技术中心 · 前端负责人' },
  { value: 'u2', label: '李思琪', description: '技术中心 · 后端负责人' },
  { value: 'u3', label: '陈雨桐', description: '产品中心 · 产品总监' },
  { value: 'u4', label: '赵一鸣', description: '人力资源部 · HRBP' },
  { value: 'u5', label: '孙嘉怡', description: '产品中心 · 设计主管' }
];

const COURSE_OPTIONS = [
  { value: 'c1', label: '新员工入职引导', category: '通用', duration: '2 课时' },
  { value: 'c2', label: '信息安全与合规', category: '通用', duration: '1 课时' },
  { value: 'c3', label: '前端工程化实践', category: '技术', duration: '6 课时' },
  { value: 'c4', label: '微服务架构入门', category: '技术', duration: '8 课时' },
  { value: 'c5', label: '产品需求分析', category: '产品', duration: '4 课时' }
];

const COURSE_COLUMNS = [
  { name: 'label', title: '课程名称', span: 12 },
  { name: 'category', title: '类别', span: 6 },
  { name: 'duration', title: '课时', span: 6 }
];

// super-select-plus 不在 FormInfo.fields 中，需通过 FormInfo.hooks.useOnChange 接入 Form
const createPlusField = Component =>
  createWithRemoteLoader({
    modules: ['components-core:FormInfo']
  })(({ remoteModules, ...props }) => {
    const [FormInfo] = remoteModules;
    const render = FormInfo.hooks.useOnChange(Object.assign({ placeholder: &#96;请选择${props.label || ''}&#96; }, props));
    return render(Component);
  });

const FunctionField = createPlusField(SelectFunction);
const IndustryField = createPlusField(SelectIndustry);
const AddressField = createPlusField(SelectAddress);

const RELATION_OPTIONS = [
  { label: '父母', value: '父母' },
  { label: '配偶', value: '配偶' },
  { label: '子女', value: '子女' },
  { label: '朋友', value: '朋友' }
];

const OnboardingForm = createWithRemoteLoader({
  modules: ['components-core:FormInfo', 'components-core:FormInfo@formModule', 'components-core:FormInfo@useFormModal', 'components-core:Modal@ModalContextHolder']
})(({ remoteModules }) => {
  const [FormInfo, formModule, useFormModal, ModalContextHolder] = remoteModules;
  const { Form, SubmitButton, CancelButton } = formModule;
  const { Input, Select, DatePicker, RadioGroup, Switch, TextArea, SuperSelect, SuperSelectTree, SuperSelectUser, SuperSelectTableList } = FormInfo.fields;
  const { message } = App.useApp();
  const column = useIsMobile() ? 1 : 2;
  const formModal = useFormModal();
  const [contacts, setContacts] = useState([]);

  const openContactModal = () => {
    const modalApi = formModal({
      title: '添加紧急联系人',
      size: 'small',
      formProps: {
        onSubmit: data => {
          setContacts(list => [...list, data]);
          message.success(&#96;已添加紧急联系人 ${data.contactName}&#96;);
          modalApi.close();
        }
      },
      children: (
        <FormInfo
          column={1}
          list={[<Input name="contactName" label="姓名" rule="REQ LEN-2-20" />, <Select name="relation" label="关系" rule="REQ" options={RELATION_OPTIONS} />, <Input name="contactPhone" label="手机号" rule="REQ PHONE" />]}
        />
      )
    });
  };

  return (
    <>
      <ModalContextHolder />
      <Form
        data={{ probation: '3', remote: false }}
        onSubmit={data => {
          message.success(&#96;已提交 ${data.name} 的入职信息&#96;);
        }}
      >
        <Page title="新员工入职" back>
          <Flex vertical gap={16}>
            <Card theme={CARD_THEME.tint} title="填写入职信息" description="带 * 为必填项。手机预览下，底部操作栏与导航合并为同一行，可通过左右圆钮切换。" />
            <FormInfo
              title="基本信息"
              column={column}
              list={[
                <Input name="name" label="姓名" rule="REQ LEN-2-20" />,
                <Input name="phone" label="手机号" rule="REQ PHONE" />,
                <Input name="email" label="邮箱" rule="REQ EMAIL" />,
                <RadioGroup
                  name="gender"
                  label="性别"
                  options={[
                    { label: '男', value: 'male' },
                    { label: '女', value: 'female' }
                  ]}
                />
              ]}
            />
            <FormInfo
              title="岗位信息"
              column={column}
              list={[
                <Select name="department" label="部门" rule="REQ" options={DEPARTMENT_OPTIONS} />,
                <Input name="position" label="职位" rule="REQ" />,
                <DatePicker name="joinDate" label="入职日期" rule="REQ" />,
                <Select name="probation" label="试用期" options={PROBATION_OPTIONS} />,
                <Switch name="remote" label="远程办公" />
              ]}
            />
            <FormInfo
              title="组织与协作（SuperSelect）"
              column={column}
              list={[
                <SuperSelectTree name="org" label="所属组织" rule="REQ" single options={ORG_OPTIONS} />,
                <SuperSelectUser name="leader" label="直属上级" rule="REQ" single options={USER_OPTIONS} />,
                <SuperSelectUser name="mentors" label="入职导师" options={USER_OPTIONS} maxLength={2} />,
                <SuperSelect name="skills" label="技能标签" options={SKILL_OPTIONS} />,
                <SuperSelectTableList name="courses" label="培训课程" options={COURSE_OPTIONS} columns={COURSE_COLUMNS} />
              ]}
            />
            <FormInfo
              title="职业背景（SuperSelectPlus）"
              column={column}
              list={[<FunctionField name="function" label="职能" rule="REQ" single />, <IndustryField name="industries" label="过往行业" />, <AddressField name="city" label="工作城市" rule="REQ" single />]}
            />
            <FormInfo
              key={contacts.map(item => item.contactPhone).join('|') || 'empty'}
              title="紧急联系人（useFormModal）"
              extra={<Button onClick={openContactModal}>添加紧急联系人</Button>}
              column={1}
              list={
                contacts.length
                  ? contacts.map((item, index) => <Input key={&#96;${item.contactPhone}-${index}&#96;} name={&#96;_emergency_${index}&#96;} label={&#96;${item.contactName}（${item.relation}）&#96;} disabled defaultValue={item.contactPhone} />)
                  : [<Input name="_emergency_empty" label="联系人" disabled placeholder="暂未添加，点击右上角通过 useFormModal 添加" />]
              }
            />
            <FormInfo title="补充说明" column={1} list={[<TextArea name="remark" label="备注" />]} />
          </Flex>
          <Page.Footer>
            <CancelButton>重置</CancelButton>
            <SubmitButton type="primary">提交</SubmitButton>
          </Page.Footer>
        </Page>
      </Form>
    </>
  );
});

const BaseExample = () => (
  <SystemLayout userInfo={{ name: 'Lucy L', email: 'lucy@company.com' }} menu={menu}>
    <OnboardingForm />
  </SystemLayout>
);

render(<BaseExample />);

```

- 弹窗
- 在 Page 中调用 components-core:Modal：useModal 命令式打开 small / default / large 三种尺寸的内容弹窗（需挂载 ModalContextHolder，移动端全屏），useConfirmModal 打开危险确认与信息提示框，用于验收弹窗在 Layout 玻璃主题下的样式
- _SystemLayout(@kne/current-lib_system-layout)[import * as _SystemLayout from "@kne/system-layout"],(@kne/current-lib_system-layout/dist/index.css),remoteLoader(@kne/remote-loader),antd(antd)

```jsx
const { default: SystemLayout, Page, BarChartIcon, Card, CARD_THEME } = _SystemLayout;
const { createWithRemoteLoader } = remoteLoader;
const { App, Flex, Button, Descriptions, Tag, Typography } = antd;

const { Paragraph } = Typography;

const menu = {
  base: '/SystemLayout',
  items: [
    { path: '/', label: 'Onboarding', toolbar: true, icon: ({ active }) => (active ? 'home' : 'home_line') },
    { group: 'HIRING', path: '/hiring', label: 'Hiring Hub', toolbar: true, icon: 'icon-assignment_ind' },
    { group: 'PEOPLE', path: '/people', label: 'Management', toolbar: true, icon: <BarChartIcon /> }
  ]
};

const CandidateDetail = () => (
  <Descriptions column={1} size="small" bordered>
    <Descriptions.Item label="姓名">李雨桐</Descriptions.Item>
    <Descriptions.Item label="岗位">前端工程师 · 4 年</Descriptions.Item>
    <Descriptions.Item label="来源">内推 · 张三</Descriptions.Item>
    <Descriptions.Item label="状态">
      <Tag color="processing">简历通过</Tag>
    </Descriptions.Item>
  </Descriptions>
);

const ModalDemo = createWithRemoteLoader({
  modules: ['components-core:Modal@useModal', 'components-core:Modal@useConfirmModal', 'components-core:Modal@ModalContextHolder']
})(({ remoteModules }) => {
  const [useModal, useConfirmModal, ModalContextHolder] = remoteModules;
  const modal = useModal();
  const confirmModal = useConfirmModal();
  const { message } = App.useApp();

  const openDetail = size => {
    modal({
      title: '候选人快览',
      size,
      confirmText: '加入待评估',
      children: (
        <Flex vertical gap={12}>
          <CandidateDetail />
          <Paragraph type="secondary" style={{ marginBottom: 0 }}>
            命令式弹窗适用于列表页「快速查看」，确认后关闭并提示。
          </Paragraph>
        </Flex>
      ),
      onConfirm: () => {
        message.success('已加入待评估队列');
      }
    });
  };

  return (
    <Page title="弹窗">
      <ModalContextHolder />
      <Flex vertical gap={16}>
        <Card theme={CARD_THEME.tint} title="components-core:Modal" description="useModal 打开内容弹窗（small / default / large，移动端全屏），需挂载 ModalContextHolder；useConfirmModal 打开确认与提示框。" />
        <Card title="内容弹窗">
          <Flex gap={8} wrap>
            <Button onClick={() => openDetail('small')}>small</Button>
            <Button type="primary" onClick={() => openDetail('default')}>
              default
            </Button>
            <Button onClick={() => openDetail('large')}>large</Button>
          </Flex>
        </Card>
        <Card title="确认框">
          <Flex gap={8} wrap>
            <Button
              danger
              onClick={() =>
                confirmModal({
                  danger: true,
                  type: 'confirm',
                  title: '确定要淘汰该候选人吗？',
                  message: '淘汰后候选人将移出当前流程，可在人才库中重新激活。',
                  onConfirm: () => message.success('已淘汰')
                })
              }
            >
              危险确认
            </Button>
            <Button
              onClick={() =>
                confirmModal({
                  type: 'info',
                  title: '操作提示',
                  message: '面试安排已同步到候选人日历，系统将在面试前一小时发送提醒。'
                })
              }
            >
              信息提示
            </Button>
          </Flex>
        </Card>
      </Flex>
    </Page>
  );
});

const BaseExample = () => (
  <SystemLayout userInfo={{ name: 'Lucy L', email: 'lucy@company.com' }} menu={menu}>
    <ModalDemo />
  </SystemLayout>
);

render(<BaseExample />);

```

- Tenant 租户设置
- 参考 telent-coach：Authenticate + SystemLayout + Tenant@Setting，演示公司/组织/用户/权限设置页；preset 已注册 components-admin，接口走 mock 数据
- _SystemLayout(@kne/current-lib_system-layout)[import * as _SystemLayout from "@kne/system-layout"],(@kne/current-lib_system-layout/dist/index.css),remoteLoader(@kne/remote-loader),reactRouterDom(react-router-dom),icons(@ant-design/icons),antd(antd)

```jsx
const { default: SystemLayout, Page, Card, CARD_THEME } = _SystemLayout;
const { createWithRemoteLoader } = remoteLoader;
const { Routes, Route, Navigate, useLocation } = reactRouterDom;
const { UserSwitchOutlined, LogoutOutlined, PartitionOutlined, UserOutlined, SafetyCertificateOutlined, HomeOutlined } = icons;
const { message } = antd;

/**
 * 参考 telent-coach/src/components/Tenant：
 * Authenticate 拉取租户用户信息 → SystemLayout 承载菜单 → Setting.* 用 Page 渲染设置页
 * 接口走 example/src/preset.js 中注册的 mock apis.tenant.*
 *
 * menu.base 取当前示例路由前缀（/:id/*），避免跳到 /SystemLayout 后丢失示例页
 */
const TenantDemoInner = createWithRemoteLoader({
  modules: [
    'components-admin:Tenant@Authenticate',
    'components-admin:Tenant@Setting',
    'components-core:Permissions',
    'components-core:Global@SetGlobal'
  ]
})(({ remoteModules, base }) => {
  const [Authenticate, Setting, Permissions, SetGlobal] = remoteModules;

  return (
    <Authenticate>
      {({ global }) => {
        const { tenantUserInfo, tenant } = global;
        return (
          <SetGlobal globalKey="tenant" value={tenant}>
            <SetGlobal globalKey="userInfo" value={{ tenantUserInfo, tenant }}>
              <Permissions request={['tenant']} type="error">
                <SystemLayout
                  logo={tenant?.logo || undefined}
                  userInfo={tenantUserInfo}
                  background="linear-gradient(180deg, #E8DCDF, #E1D1E3, #DED7EF, #D5E0F1)"
                  menu={{
                    base,
                    items: [
                      {
                        path: '/',
                        label: '工作台',
                        toolbar: true,
                        icon: <HomeOutlined />
                      },
                      {
                        group: 'tenantSetting',
                        groupLabel: '系统设置',
                        label: '公司信息',
                        path: '/setting/company',
                        icon: { type: 'gongsi' }
                      },
                      {
                        group: 'tenantSetting',
                        groupLabel: '系统设置',
                        label: '组织架构',
                        path: '/setting/org',
                        icon: <PartitionOutlined />
                      },
                      {
                        group: 'tenantSetting',
                        groupLabel: '系统设置',
                        label: '用户管理',
                        path: '/setting/user',
                        toolbar: true,
                        icon: <UserOutlined />
                      },
                      {
                        group: 'tenantSetting',
                        groupLabel: '系统设置',
                        label: '权限管理',
                        path: '/setting/permission',
                        icon: <SafetyCertificateOutlined />
                      },
                      {
                        group: 'account',
                        groupLabel: '账号',
                        label: '切换租户',
                        icon: <UserSwitchOutlined />,
                        onClick: () => message.info('示例环境：切换租户（mock）')
                      },
                      {
                        group: 'account',
                        groupLabel: '账号',
                        label: '退出登录',
                        icon: <LogoutOutlined />,
                        onClick: () => message.info('示例环境：退出登录（mock）')
                      }
                    ]
                  }}
                >
                  <Routes>
                    <Route
                      path={base}
                      element={
                        <Page title="工作台">
                          <Card
                            theme={CARD_THEME.glass}
                            subtitle="当前租户"
                            title={tenant?.name}
                            extra={&#96;${tenantUserInfo?.name || ''}（${tenantUserInfo?.email || ''}）&#96;}
                            description="左侧菜单进入「系统设置」可体验 components-admin:Tenant@Setting 的公司 / 组织 / 用户 / 权限页面，接口均走 mock 数据。"
                          />
                        </Page>
                      }
                    />
                    <Route
                      path={&#96;${base}/setting/company&#96;}
                      element={<Setting.Company>{({ title, children }) => <Page title={title}>{children}</Page>}</Setting.Company>}
                    />
                    <Route
                      path={&#96;${base}/setting/org&#96;}
                      element={
                        <Setting.Org baseUrl={&#96;${base}/setting&#96;}>
                          {({ title, children }) => <Page title={title}>{children}</Page>}
                        </Setting.Org>
                      }
                    />
                    <Route
                      path={&#96;${base}/setting/user&#96;}
                      element={
                        <Setting.User>
                          {({ title, titleExtra, children }) => (
                            <Page title={title} extra={titleExtra}>
                              {children}
                            </Page>
                          )}
                        </Setting.User>
                      }
                    />
                    <Route
                      path={&#96;${base}/setting/permission&#96;}
                      element={
                        <Setting.Permission>
                          {({ title, titleExtra, children }) => (
                            <Page title={title} extra={titleExtra}>
                              {children}
                            </Page>
                          )}
                        </Setting.Permission>
                      }
                    />
                    <Route path="*" element={<Navigate to={base} replace />} />
                  </Routes>
                </SystemLayout>
              </Permissions>
            </SetGlobal>
          </SetGlobal>
        );
      }}
    </Authenticate>
  );
});

const BaseExample = () => {
  const { pathname } = useLocation();
  // /:exampleId/... → 取第一段作为示例 base，保证菜单导航仍落在当前示例 :id/* 下
  const base = '/' + (pathname.replace(/^\//, '').split('/')[0] || 'Tenant 租户设置');
  return <TenantDemoInner base={base} />;
};

render(<BaseExample />);

```

- Card 卡片体系
- Card / CARD_THEME 与 BOX_THEME 对照；含业务扩展区块（preset 继承注册、createCardTheme 追加 css）
- _SystemLayout(@kne/current-lib_system-layout)[import * as _SystemLayout from "@kne/system-layout"],(@kne/current-lib_system-layout/dist/index.css),antd(antd),icons(@ant-design/icons)

```jsx
const { default: SystemLayout, Page, Card, CARD_THEME, BOX_THEME, preset, createCardTheme } = _SystemLayout;
const { Flex, Typography, Space, Tag, Button, Row, Col, Statistic, Segmented, Empty } = antd;
const { Text, Title, Paragraph } = Typography;
const { RocketOutlined, CheckCircleOutlined, ThunderboltOutlined } = icons;
const { useState } = React;

// —— 业务扩展（可选）：优先级高于包内系统主题 ——
// 1) preset：基于系统主题浅合并，注册业务主题名（勿直接污染 CARD_THEME.*）
const glassBase = preset().card.themes[CARD_THEME.glass] || {};
preset({
  card: {
    themes: {
      'biz-glass-roomy': {
        ...glassBase,
        padding: 28,
        titleFontSize: 18,
        headerMarginBottom: 12
      }
    }
  }
});
// 2) createCardTheme：继承 base + 追加 css
createCardTheme({
  name: 'biz-section-fill',
  base: CARD_THEME.section,
  css: &#96;
    & { min-height: 160px; }
    & [data-slot="content"] {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 96px;
    }
  &#96;
});


const SYSTEM_THEMES = [
  {
    key: 'glass',
    theme: CARD_THEME.glass,
    title: 'glass',
    desc: '默认内容卡：liquid glass，融入 SystemLayout 背景'
  },
  {
    key: 'solid',
    theme: CARD_THEME.solid,
    title: 'solid',
    desc: '更致密的玻璃，适合列表项 / 浮层'
  },
  {
    key: 'tint',
    theme: CARD_THEME.tint,
    title: 'tint',
    desc: '主色染色玻璃，欢迎区 / 提示区'
  },
  {
    key: 'accent',
    theme: CARD_THEME.accent,
    title: 'accent',
    desc: '顶部色带，统计 / 概览卡',
    color: '#52c41a'
  },
  {
    key: 'banner',
    theme: CARD_THEME.banner,
    title: 'banner',
    desc: '多色洗底横幅：prefix + 标题/描述 + 右侧 CTA'
  },
  {
    key: 'panel',
    theme: CARD_THEME.panel,
    title: 'panel',
    desc: '白底浅边轻阴影，实心信息面板'
  },
  {
    key: 'section',
    theme: CARD_THEME.section,
    title: 'section',
    desc: '分区卡：白底无阴影 + 标题左侧主色竖条'
  }
];

const BUILTIN_THEMES = [
  { key: 'ribbon', theme: BOX_THEME.ribbon, title: 'ribbon', desc: 'BOX_THEME：顶栏色带 + 嵌套条目' },
  { key: 'inset', theme: BOX_THEME.inset, title: 'inset', desc: 'BOX_THEME：白底容器 + 浅色内嵌条目' },
  { key: 'halo', theme: BOX_THEME.halo, title: 'halo', desc: 'BOX_THEME：光晕底 + 圆环媒体区' },
  { key: 'split', theme: BOX_THEME.split, title: 'split', desc: 'BOX_THEME：渐变底 + 双栏子卡结构' }
];


const SampleItems = () => (
  <>
    <Card title="条目 A" description="嵌套条目示例" extra="高" hover={false} />
    <Card title="条目 B" description="用于 ribbon / inset 等主题" extra="中" hover={false} />
  </>
);

const SectionDemoExtra = ({ view, onViewChange }) => (
  <Space wrap size={8}>
    <Tag color="processing">全部 0</Tag>
    <Tag color="success">新兴 0</Tag>
    <Tag color="warning">增强 0</Tag>
    <Tag>稳定 0</Tag>
    <Tag color="purple">下降 0</Tag>
    <Segmented size="small" value={view} onChange={onViewChange} options={[{ label: '列表', value: 'list' }, { label: '分栏', value: 'cols' }]} />
  </Space>
);

const CardSystemExample = () => {
  const [sectionView, setSectionView] = useState('list');
  return (
  <SystemLayout
    background="linear-gradient(180deg, #E8DCDF, #E1D1E3, #DED7EF, #D5E0F1)"
    userInfo={{ name: 'Demo', email: 'card@system-layout' }}
    menu={{
      base: '/SystemLayout',
      items: [{ path: '/', label: 'Card 体系', toolbar: true, icon: 'home' }]
    }}
  >
    <Page title="Card 卡片体系">
      <Flex vertical gap={20}>
        <Card theme={CARD_THEME.tint} hover={false}>
          <Flex vertical gap={8}>
            <Title level={4} style={{ margin: 0 }}>
              Card 卡片体系
            </Title>
            <Paragraph type="secondary" style={{ margin: 0 }}>
              引入 <Text code>Card</Text> / <Text code>CARD_THEME</Text> / <Text code>BOX_THEME</Text>
              即可使用；系统主题在包加载时已自动合并，日常无需调 <Text code>preset</Text>
              。需要自定义时见下方「业务扩展」。
            </Paragraph>
            <Space wrap>
              {Object.entries(CARD_THEME).map(([name, value]) => (
                <Tag key={name} color="processing">
                  {name} → {value}
                </Tag>
              ))}
            </Space>
          </Flex>
        </Card>

        <Title level={5} style={{ margin: 0 }}>
          业务扩展（preset / createCardTheme）
        </Title>
        <Paragraph type="secondary" style={{ margin: 0 }}>
          日常零配置即可用系统主题。仅当要加大间距、等高铺满等再扩展；业务 <Text code>preset</Text> 同名字段会覆盖包内置。
        </Paragraph>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={12}>
            <Card theme={CARD_THEME.glass} title="系统 glass（对照）" description="未扩展，包内默认" hover={false}>
              <Text type="secondary">theme={'{'}CARD_THEME.glass{'}'}</Text>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card theme="biz-glass-roomy" title="preset 扩展 · biz-glass-roomy" description="继承 glass，加大 padding / 标题字号" hover={false}>
              <Flex vertical gap={6}>
                <Text type="secondary">theme=&quot;biz-glass-roomy&quot;</Text>
                <Text code style={{ fontSize: 12, whiteSpace: 'pre-wrap' }}>
                  {&#96;preset({ card: { themes: {
  'biz-glass-roomy': {
    ...preset().card.themes[CARD_THEME.glass],
    padding: 28,
    titleFontSize: 18
  }
}}})&#96;}
                </Text>
              </Flex>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card theme={CARD_THEME.section} title="系统 section（对照）" extra={<Tag>对照</Tag>}>
              <Text type="secondary">theme={'{'}CARD_THEME.section{'}'}</Text>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card theme="biz-section-fill" title="createCardTheme · biz-section-fill" extra={<Tag color="processing">扩展</Tag>}>
              <Flex vertical gap={6} style={{ width: '100%', alignItems: 'center' }}>
                <Text type="secondary">继承 section + 追加 css（min-height / content 居中）</Text>
                <Text code style={{ fontSize: 12, whiteSpace: 'pre-wrap' }}>
                  {&#96;createCardTheme({
  name: 'biz-section-fill',
  base: CARD_THEME.section,
  css: '& { min-height: 160px; } …'
})&#96;}
                </Text>
              </Flex>
            </Card>
          </Col>
        </Row>

        <Title level={5} style={{ margin: 0 }}>
          系统主题（CARD_THEME）
        </Title>
        <Row gutter={[12, 12]}>
          {SYSTEM_THEMES.filter(item => item.key !== 'banner' && item.key !== 'panel' && item.key !== 'section').map(item => (
            <Col xs={24} md={12} key={item.key}>
              <Card theme={item.theme} color={item.color} title={item.title} description={item.desc} hover={item.key !== 'tint'}>
                <Text type="secondary">theme={'{'}CARD_THEME.{item.key}{'}'}</Text>
              </Card>
            </Col>
          ))}
        </Row>

        <Card
          theme={CARD_THEME.banner}
          prefix={
            <span
              style={{
                display: 'inline-flex',
                width: 40,
                height: 40,
                borderRadius: 10,
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #818cf8, #4f46e5)',
                color: '#fff'
              }}
            >
              <RocketOutlined />
            </span>
          }
          title="岗位洞察横幅（banner）"
          description="带 prefix 时仍保持渐变底；右侧 extra 相对标题+描述垂直居中"
          extra={
            <Button type="link" style={{ padding: 0, fontWeight: 700 }}>
              查看详情
            </Button>
          }
        />

        <Row gutter={[12, 12]}>
          <Col xs={24} md={12}>
            <Card theme={CARD_THEME.panel} title="panel · 优先级缺口" extra={<Tag>3</Tag>}>
              <Flex vertical gap={8}>
                <Text>白底浅边轻阴影，适合对照表、缺口列表等需要稳定对比的信息块。</Text>
                <Space>
                  <CheckCircleOutlined style={{ color: '#52c41a' }} />
                  <Text>theme={'{'}CARD_THEME.panel{'}'}</Text>
                </Space>
              </Flex>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card theme={CARD_THEME.accent} color="#1677ff" title="accent · 指标" padding={16}>
              <Statistic title="本周完成" value={128} suffix="项" valueStyle={{ color: '#1677ff' }} />
            </Card>
          </Col>
        </Row>

        <Card
          theme={CARD_THEME.section}
          title="任务"
          extra={<SectionDemoExtra view={sectionView} onViewChange={setSectionView} />}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 220,
              padding: '32px 16px',
              border: '1px dashed #e2e8f0',
              borderRadius: 12,
              background: '#f8fafc'
            }}
          >
            <Empty description={sectionView === 'list' ? '暂无任务（列表）' : '暂无任务（分栏）'} />
          </div>
        </Card>

        <Title level={5} style={{ margin: '8px 0 0' }}>
          外观主题（BOX_THEME）
        </Title>

        <Row gutter={[12, 12]}>
          {BUILTIN_THEMES.map(item => (
            <Col xs={24} md={12} key={item.key}>
              <Card
                theme={item.theme}
                title={item.title}
                description={item.desc}
                prefix={item.key === 'halo' ? <ThunderboltOutlined style={{ fontSize: 28 }} /> : undefined}
                footer={
                  item.key === 'halo' ? (
                    <Space size={24}>
                      <Flex vertical>
                        <Text type="secondary">就绪</Text>
                        <Text strong>72%</Text>
                      </Flex>
                      <Flex vertical>
                        <Text type="secondary">缺口</Text>
                        <Text strong>5</Text>
                      </Flex>
                      <Flex vertical>
                        <Text type="secondary">更新</Text>
                        <Text strong>今天</Text>
                      </Flex>
                    </Space>
                  ) : undefined
                }
              >
                {item.key === 'ribbon' || item.key === 'inset' || item.key === 'split' ? (
                  <SampleItems />
                ) : (
                  <Text type="secondary">theme=&quot;{item.theme}&quot;</Text>
                )}
              </Card>
            </Col>
          ))}
        </Row>
      </Flex>
    </Page>
  </SystemLayout>
  );
};

render(<CardSystemExample />);

```

- 图标字体
- 项目内置的图标字体列表
- _fontList(./src/icons/fonts),(./src/icons/index),_modulesDev(@kne/modules-dev/dist/create-entry)

```jsx
const { default: fonts } = _fontList;
const { FontList } = _modulesDev;

const BaseExample = () => {
  return <FontList fonts={fonts} />;
};

render(<BaseExample />);

```

### API

#### SystemLayout

系统初始化布局组件，提供页面整体结构，包含侧边菜单、用户信息、页面内容区和移动端工具栏。支持桌面端和移动端两种模式。

##### 属性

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

##### 移动端规范

移动端按触控与可读性要求统一尺寸。是否为移动端统一以 Layout 的移动端状态为准（`isMobile` 属性，或视口 / 预览边界宽度 ≤ 768px），不按内容区宽度判断：桌面端即使侧边菜单让内容区窄于 768px，也保持桌面尺寸。

- 正文字号 15px（antd token `fontSize: 15`），标签、辅助说明等次要文字保持 13–14px
- antd 控件默认 `componentSize="large"`（高 40px），`components-core:FormInfo` 字段同样放大到 40px
- 所有输入框（含 TablePage 搜索框等固定尺寸控件）字号不低于 16px，iOS 聚焦输入框时不会缩放页面
- 页面左右与内容区边距 16px，导航标题 17px 加粗，导航栏圆钮 40px
- FormInfo / InfoPage 的分组（`.ant-card.part`）渲染为玻璃卡片，移动端内边距 16px
- 底部 Toolbar 高 62px、左右边距 20px；与 Page.Footer 合并时，底栏态（左侧圆钮 + 底栏）整行 48px，展开导航态右侧圆钮与 Toolbar 同为 62px，圆钮与底栏间距 12px

##### userInfo 配置

| 属性 | 类型 | 说明 |
|------|------|------|
| `name` | `string` | 用户名 |
| `email` | `string` | 邮箱 |
| `avatar` | `ReactNode` \| `string` | 头像。推荐传 JSX；传 `string` 时用 antd Avatar 的 `src` |
| `phone` | `string` | 手机号 |
| `description` | `string` | 描述信息 |
| `extra` | `ReactNode` | 额外展示内容（展开态显示在用户信息下方）。常用于传入外部语言切换组件（如 `components-admin:Account@Language`）；槽位样式由 UserCard `user-extra` 提供 |

##### aiDialog 配置

| 属性 | 类型 | 说明 |
|------|------|------|
| `title` | `string` | 对话框标题 |
| `content` | `ReactNode` | 对话框内容 |

> AI 对话框在桌面端支持三种状态：`closed`（关闭）、`small`（小窗口）、`inner`（内嵌面板），通过菜单底部入口按钮打开；`small` 与 `inner` 之间可通过窗口右上角图标切换。
>
> 移动端入口为悬浮在右下角（工具栏上方）的可拖动按钮，点击后以全屏形式展示对话框，仅提供关闭按钮，不支持内嵌面板模式。

---

#### Menu 配置

Menu 组件由 SystemLayout 的 `menu` 属性配置，不需要单独使用。

##### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `base` | `string` | `''` | 菜单基础路径，用于路由匹配时去除路径前缀 |
| `items` | `array` | - | 菜单项数组，详见 menu items 配置 |
| `activeKey` | `string` \| `function` | - | 当前激活项的 key，函数形式为 `(item, { menuOpen, base }) => boolean` |
| `onChange` | `function` | - | 菜单项点击回调 `(item, { menuOpen, base }) => void` |

##### menu items 配置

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

##### icon 配置

icon 支持多种格式：

- **string**：图标类型名，如 `'icon-assignment_ind'`，使用 `@kne/react-icon` 渲染
- **function**：`({ active, menuOpen }) => string`，根据激活状态和菜单展开状态返回图标名
- **ReactElement**：自定义图标元素
- **object**：`{ type: string, ... }`，props 传递给 Icon 组件

---

#### Page

页面内容区组件，作为 SystemLayout 的子组件使用，提供标题栏、操作按钮、返回按钮等功能。

##### 属性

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

##### children 为函数时

当 `children` 为函数时，Page 将渲染控制权交给子组件，函数接收以下参数：

| 参数 | 类型 | 说明 |
|------|------|------|
| `navbar` | `ReactElement` | 导航栏元素 |
| `className` | `string` | 内容区类名（包含 noPadding 等修饰类） |
| `render` | `function` | 标准渲染函数，`({ children, className }) => ReactElement`，用于包裹自定义内容以保持标准页面结构 |
| `pageLoading` | `ReactElement` | 加载状态元素（含骨架屏），可直接返回以显示加载状态 |

##### buttonProps 配置

| 属性 | 类型 | 说明 |
|------|------|------|
| `showLength` | `number` | 直接显示的按钮数量，其余收起到"更多"按钮中 |
| `list` | `array` | 按钮配置数组，每项为 antd Button 的 props |
| `moreType` | `string` | "更多"按钮的类型 |

##### 移动端导航栏右侧

移动端右侧由独立的玻璃圆钮组成，常态与滚动后的胶囊态形态一致：

- `buttonProps`：全部按钮收进"更多"圆钮，点击后向右下展开菜单，`showLength`、`more`、`placement` 由 Page 接管
- `extra`：放在玻璃胶囊内，渲染结果为空时自动隐藏
- 用户头像：始终显示头像圆钮（未配置 `userInfo.avatar` 时为默认头像），点击打开左侧菜单

##### 移动端菜单入口

- 一级页面（不传 `back`）：左上角为菜单按钮，右侧头像圆钮同样可打开菜单
- 二级页面（传 `back`）：左上角只放返回按钮，通过右侧头像圆钮打开菜单；`back` 只用于从上级页面进入的页面

##### Page.PageLoading

加载状态子组件，展示 Skeleton 骨架屏。

##### Page.Footer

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

#### useLayoutContext

获取 Layout 上下文的 Hook，在 SystemLayout 内部的子组件中使用。

```js
import { useLayoutContext } from '@kne/system-layout';
const { setToolbarShow, setNavbarShow, setMenuOpen, deviceIsMobile, logo, userAvatar } = useLayoutContext();
```

##### 返回值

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

#### ModuleSwitcher / MenuHeaderStack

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

##### ModuleSwitcher 属性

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

#### isMobile

同步检测当前设备是否为移动端，基于 `window.matchMedia` 和移动端断点（768px）判断。

```js
import { isMobile } from '@kne/system-layout';
const mobile = isMobile(); // boolean
```

#### useIsMobile

响应式移动端检测 Hook，窗口尺寸变化时自动更新。

```js
import { useIsMobile } from '@kne/system-layout';
const mobile = useIsMobile(); // boolean
```

#### MOBILE_BREAKPOINT

移动端断点常量（`768px`），可与 `@kne/responsive-utils` 配合使用。

```js
import { MOBILE_BREAKPOINT } from '@kne/system-layout';
```

---

#### themeToken

Ant Design 主题 Token 配置对象，将 `Input`、`InputNumber`、`Card`、`Tree`、`Select`、`DatePicker` 组件的背景色设为透明，适配 SystemLayout 的半透明背景风格。

```js
import { themeToken } from '@kne/system-layout';
// 在 ConfigProvider 中使用
<ConfigProvider theme={themeToken}>
  <SystemLayout>...</SystemLayout>
</ConfigProvider>
```

---

#### Card / CARD_THEME（卡片体系）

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

##### 体系分层

| 层级 | 常量 | 说明 |
|------|------|------|
| 玻璃系 | `CARD_THEME` | `glass` / `solid` / `tint` / `accent`：liquid glass，融入 SystemLayout 半透明背景 |
| 结构系 | `CARD_THEME` | `banner` / `panel` / `section`：固定结构或实心底，不走玻璃色板 |
| 外观主题 | `BOX_THEME` | `ribbon` / `inset` / `halo` / `split` |

##### 主题优先级（后写覆盖先写）

1. 包内预置外观主题（`BOX_THEME`）
2. **包加载时合并的系统主题**（`CARD_THEME`，业务零启动代码）
3. **业务 `preset` / `createCardTheme`（最高）**

同主题名、同字段以业务为准。

##### CARD_THEME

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

##### BOX_THEME

| 常量 | `theme` | 说明 |
|------|---------|------|
| `BOX_THEME.ribbon` | `ribbon` | 顶栏色带 + 嵌套条目（子 `Card` 作为条目） |
| `BOX_THEME.inset` | `inset` | 白底容器 + 浅色内嵌条目 |
| `BOX_THEME.halo` | `halo` | 光晕底 + 圆环媒体区 + 底栏指标（适合 `prefix` / `footer`） |
| `BOX_THEME.split` | `split` | 渐变底 + 内容区双栏子卡 |

##### 常用组合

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

##### Card 常用属性

| 属性 | 说明 |
|------|------|
| `theme` | 主题名：`CARD_THEME.*` / `BOX_THEME.*` 或自定义名 |
| `color` | 主色；默认跟随 `--sl-primary`，传入则按该色重算色板 |
| `title` / `subtitle` / `description` | 标题区文案 |
| `prefix` / `extra` / `footer` | 前缀媒体、右侧操作、底栏 |
| `padding` / `radius` / `hover` / `colors` | 结构与交互微调；可嵌套子 `Card` |

##### 相关导出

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

##### 业务扩展主题（可选）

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

##### 注意

- 引入本库样式：`import '@kne/system-layout/dist/index.css'`
- 玻璃场景不要用默认不透明白卡硬盖；需要实心底时用 `panel` / `section`
- `section` 的左侧竖条依赖标题节点与左 padding（24px）；无 `title` 时不会出现竖条
- 筛选 Tag、Segmented、空状态等是**内容**，放 `extra` / `children`，不要写进主题 CSS

---


#### 响应式工具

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

<!--END_SECTION:DOC_MD-->
