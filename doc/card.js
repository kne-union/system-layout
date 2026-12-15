const { default: SystemLayout, Page, Card, CARD_THEME } = _SystemLayout;
const { Flex, Typography, Space, Tag, Button, Row, Col, Statistic, Segmented, Empty } = antd;
const { Text, Title, Paragraph } = Typography;
const { RocketOutlined, CheckCircleOutlined, ThunderboltOutlined } = icons;
const { useState } = React;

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
  { key: 'ribbon', theme: 'ribbon', title: 'ribbon', desc: 'react-box 内置：顶栏色带 + 嵌套条目' },
  { key: 'inset', theme: 'inset', title: 'inset', desc: 'react-box 内置：白底容器 + 浅色内嵌条目' },
  { key: 'halo', theme: 'halo', title: 'halo', desc: 'react-box 内置：光晕底 + 圆环媒体区' },
  { key: 'split', theme: 'split', title: 'split', desc: 'react-box 内置：渐变底 + 双栏子卡结构' }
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
              基于 @kne/react-box 的卡片系统
            </Title>
            <Paragraph type="secondary" style={{ margin: 0 }}>
              从 <Text code>@kne/system-layout</Text> 引入 <Text code>Card</Text> / <Text code>CARD_THEME</Text>
              。玻璃系主题贴合 Layout 半透明背景；<Text code>banner</Text> / <Text code>panel</Text> / <Text code>section</Text> 为通用结构主题；
              <Text code>ribbon</Text> / <Text code>inset</Text> / <Text code>halo</Text> / <Text code>split</Text> 为 react-box 内置外观，可直接
              <Text code>theme=&quot;…&quot;</Text> 使用。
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
          system-layout 注册主题（CARD_THEME）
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
          react-box 内置主题（字符串 theme）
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
