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
  css: `
    & { min-height: 160px; }
    & [data-slot="content"] {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 96px;
    }
  `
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
                  {`preset({ card: { themes: {
  'biz-glass-roomy': {
    ...preset().card.themes[CARD_THEME.glass],
    padding: 28,
    titleFontSize: 18
  }
}}})`}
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
                  {`createCardTheme({
  name: 'biz-section-fill',
  base: CARD_THEME.section,
  css: '& { min-height: 160px; } …'
})`}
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
