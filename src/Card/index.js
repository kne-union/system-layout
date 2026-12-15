import { Card, preset, createThemeColors } from '@kne/react-box';
import '@kne/react-box/dist/index.css';

// 主题注册色：实例未传 color 时走 --sl-* 变量，跟随宿主主色；传了其它色则按该色计算
const SYSTEM_COLOR = '#4183f0';

export const CARD_THEME = {
  glass: 'system-glass',
  solid: 'system-solid',
  tint: 'system-tint',
  accent: 'system-accent',
  // 横幅：多色洗底 + prefix/标题/描述/右侧 extra 网格（自 talent-saas InsightBanner 泛化）
  banner: 'system-banner',
  // 实心底面板：白底浅边 + 轻阴影（自 talent-saas readinessGaps 泛化）
  panel: 'system-panel',
  // 分区卡：白底浅边无阴影 + 标题左侧主色竖条（自 talent-saas RoleInsights 泛化）
  section: 'system-section'
};

const mix = (color, percent) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const pickDefined = (overrides = {}) => Object.fromEntries(Object.entries(overrides).filter(([, value]) => value != null));

const createPalette = build => (color, overrides) => {
  const isSystem = !color || color.toLowerCase() === SYSTEM_COLOR;
  const primary = isSystem ? `var(--sl-primary, ${SYSTEM_COLOR})` : color;
  return Object.assign(
    {},
    createThemeColors(color || SYSTEM_COLOR),
    {
      color: primary,
      accentDeep: primary,
      glow: mix(primary, 45),
      subtitleColor: primary,
      titleColor: 'var(--sl-text-1, #1f2329)',
      mutedColor: 'var(--sl-text-2, #646a73)',
      descriptionColor: 'var(--sl-text-2, #646a73)',
      itemBorderColor: 'var(--sl-divider, rgba(17, 24, 39, 0.06))',
      itemBackground: 'rgba(255, 255, 255, 0.72)',
      itemTitleColor: 'var(--sl-text-1, #1f2329)',
      itemPrefixBg: mix(primary, 12),
      itemPrefixColor: primary,
      footerBorder: 'var(--sl-divider, rgba(17, 24, 39, 0.06))',
      footerValue: 'var(--sl-text-1, #1f2329)',
      metricColor: primary,
      transition: 'box-shadow 0.25s ease, border-color 0.25s ease, background-color 0.25s ease'
    },
    build(primary),
    pickDefined(overrides)
  );
};

const baseTheme = {
  color: SYSTEM_COLOR,
  accent: true,
  accentBar: false,
  radius: 12,
  padding: 20,
  titleFontSize: 16,
  titleFontWeight: 600,
  titleLetterSpacing: 0,
  subtitleFontSize: 12,
  subtitleFontWeight: 500,
  subtitleLetterSpacing: 0,
  subtitleTextTransform: 'none',
  extraFontSize: 13,
  descriptionFontSize: 13,
  headerMarginBottom: 12,
  contentGap: 12,
  itemRadius: 10,
  itemTitleFontSize: 14,
  itemTitleFontWeight: 500
};

// liquid glass：半透明渐变底 + 左上斜向高光 + 白色高光描边 + 内侧顶部亮边 + 背景模糊增饱和
const SHEEN = 'linear-gradient(135deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 42%)';
const glassBody = (top, bottom) => `linear-gradient(180deg, rgba(255, 255, 255, ${top}) 0%, rgba(255, 255, 255, ${bottom}) 100%)`;
const glassShadow = (depth = 0.1) => `inset 0 1px 0 0 rgba(255, 255, 255, 0.9), inset 0 0 0 0.5px rgba(255, 255, 255, 0.4), 0 1px 2px 0 rgba(78, 96, 139, 0.06), 0 6px 20px -4px rgba(78, 96, 139, ${depth})`;
const glassHoverShadow = `inset 0 1px 0 0 rgba(255, 255, 255, 0.95), inset 0 0 0 0.5px rgba(255, 255, 255, 0.5), 0 2px 4px 0 rgba(78, 96, 139, 0.08), 0 12px 32px -6px rgba(78, 96, 139, 0.2)`;
const glassCss = `& { backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px) saturate(180%); }`;

const liquidGlass = ({ top, bottom, tint = [], depth }) => ({
  surface: 'transparent',
  backgroundImage: [SHEEN, ...tint, glassBody(top, bottom)].join(', '),
  borderColor: 'rgba(255, 255, 255, 0.7)',
  shadow: glassShadow(depth),
  hoverShadow: glassHoverShadow,
  hoverBorderColor: 'rgba(255, 255, 255, 0.9)'
});

/** 横幅色板：多色渐变洗底 + 软边框，无投影 */
const createBannerPalette = (color, overrides = {}) => {
  const primary = color || SYSTEM_COLOR;
  return createThemeColors(primary, {
    backgroundImage: 'linear-gradient(99.56deg, rgba(79, 70, 229, 0.07) 0%, rgba(34, 211, 238, 0.07) 55%, rgba(240, 171, 252, 0.07) 100%)',
    borderColor: 'rgba(79, 70, 229, 0.16)',
    surface: 'transparent',
    titleColor: '#0F172A',
    mutedColor: '#64748B',
    descriptionColor: '#64748B',
    itemTitleColor: '#0F172A',
    itemBackground: 'transparent',
    itemBorderColor: 'transparent',
    shadow: 'none',
    hoverShadow: 'none',
    hoverBorderColor: 'rgba(79, 70, 229, 0.16)',
    transition: 'none',
    ...overrides
  });
};

/** 实心底面板：白底 + 浅边 + 轻阴影 */
const createPanelPalette = (color, overrides = {}) => {
  const primary = color || SYSTEM_COLOR;
  return createThemeColors(primary, {
    borderColor: '#E2E8F0',
    surface: '#FFFFFF',
    panelFrom: '#FFFFFF',
    panelTo: '#FFFFFF',
    backgroundImage: 'none',
    glow: 'transparent',
    titleColor: '#0F172A',
    mutedColor: '#64748B',
    descriptionColor: '#64748B',
    shadow: '0 4px 16px rgba(15, 23, 42, 0.06)',
    hoverShadow: '0 4px 16px rgba(15, 23, 42, 0.06)',
    hoverBorderColor: '#E2E8F0',
    transition: 'none',
    ...overrides
  });
};

/** 分区卡：白底浅边、无投影；标题强调条用主色 */
const createSectionPalette = (color, overrides = {}) => {
  const isSystem = !color || color.toLowerCase() === SYSTEM_COLOR;
  const primary = isSystem ? `var(--primary-color, var(--sl-primary, ${SYSTEM_COLOR}))` : color;
  return createThemeColors(color || SYSTEM_COLOR, {
    borderColor: 'rgba(15, 23, 42, 0.06)',
    surface: '#FFFFFF',
    panelFrom: '#FFFFFF',
    panelTo: '#FFFFFF',
    backgroundImage: 'none',
    glow: 'transparent',
    color: primary,
    accentDeep: primary,
    titleColor: '#111827',
    mutedColor: '#94A3B8',
    descriptionColor: '#64748B',
    shadow: 'none',
    hoverShadow: 'none',
    hoverBorderColor: 'rgba(15, 23, 42, 0.06)',
    transition: 'none',
    ...overrides
  });
};

const bannerThemeCss = `
  & {
    background-color: transparent;
    background-image: var(--card-background-image);
    box-shadow: none;
  }
  &:hover {
    box-shadow: none;
    border-color: var(--card-border);
  }
  & [data-slot="media"] {
    align-items: center;
    width: 100%;
  }
  & [data-slot="main"] {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    column-gap: 16px;
    width: 100%;
    min-width: 0;
  }
  & [data-slot="header"] {
    display: contents;
  }
  & [data-slot="title-wrap"] {
    grid-column: 1;
    grid-row: 1;
    min-width: 0;
  }
  & [data-slot="title"] {
    color: var(--card-title, #0F172A);
    font-size: var(--card-title-size, 14px);
    font-weight: var(--card-title-weight, 600);
    line-height: var(--card-title-leading, 20px);
    white-space: normal;
  }
  & [data-slot="content"] {
    grid-column: 1;
    grid-row: 2;
    padding: 0;
    margin: 0;
  }
  & [data-slot="description"] {
    line-height: 16px;
    color: var(--card-description-color, #64748B);
  }
  & [data-slot="extra"] {
    grid-column: 2;
    grid-row: 1 / 3;
    align-self: center;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: var(--primary-color, var(--sl-primary, ${SYSTEM_COLOR}));
    font-size: 13.5px;
    font-weight: 700;
    line-height: 1;
  }
  & [data-slot="prefix"] {
    align-items: center;
  }
`;

const panelThemeCss = `
  & {
    background: #FFFFFF !important;
    background-image: none !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06) !important;
  }
  &:hover {
    border-color: #E2E8F0 !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06) !important;
  }
  & [data-slot="header"] {
    align-items: center;
    margin-bottom: 14px;
  }
  & [data-slot="title"] {
    color: #0F172A;
    font-size: 16px;
    font-weight: 700;
  }
  & [data-slot="extra"] {
    display: inline-flex;
    align-items: center;
  }
  & [data-slot="content"] {
    padding: 0 !important;
  }
`;

// 左 padding 24px：标题 ::before 用 left:-24px 贴齐卡片左缘（对齐 RoleInsights.section-title）
const sectionThemeCss = `
  & {
    background: #FFFFFF !important;
    background-image: none !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 12px !important;
    box-shadow: none !important;
    overflow: visible;
  }
  &:hover {
    border-color: rgba(15, 23, 42, 0.06) !important;
    box-shadow: none !important;
  }
  & [data-slot="header"] {
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }
  & [data-slot="title-wrap"] {
    min-width: 0;
  }
  & [data-slot="title"] {
    position: relative;
    margin: 0;
    color: #111827;
    font-size: 20px;
    font-weight: 600;
    line-height: 24px;
    letter-spacing: 0.15px;
  }
  & [data-slot="title"]::before {
    content: '';
    position: absolute;
    left: -24px;
    top: 0;
    width: 4px;
    height: 24px;
    border-radius: 0 4px 4px 0;
    background: var(--card-accent, var(--primary-color, var(--sl-primary, ${SYSTEM_COLOR})));
  }
  & [data-slot="extra"] {
    display: inline-flex;
    flex: 1;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    min-width: 0;
  }
  & [data-slot="content"] {
    padding: 0 !important;
  }
`;

preset({
  card: {
    createThemeColors: {
      [CARD_THEME.glass]: createPalette(() => liquidGlass({ top: 0.62, bottom: 0.36, depth: 0.08 })),
      [CARD_THEME.solid]: createPalette(() => ({
        ...liquidGlass({ top: 0.9, bottom: 0.72, depth: 0.12 }),
        itemBackground: 'var(--sl-field-bg, rgba(118, 118, 128, 0.1))',
        itemBorderColor: 'transparent'
      })),
      [CARD_THEME.tint]: createPalette(primary => ({
        ...liquidGlass({
          top: 0.56,
          bottom: 0.32,
          depth: 0.1,
          tint: [`linear-gradient(135deg, ${mix(primary, 16)} 0%, ${mix(primary, 4)} 100%)`]
        }),
        titleColor: primary
      })),
      [CARD_THEME.accent]: createPalette(primary => ({
        ...liquidGlass({
          top: 0.72,
          bottom: 0.46,
          depth: 0.1,
          tint: [`linear-gradient(180deg, ${mix(primary, 10)} 0%, transparent 56px)`]
        }),
        hoverBorderColor: mix(primary, 28)
      })),
      [CARD_THEME.banner]: createBannerPalette,
      [CARD_THEME.panel]: createPanelPalette,
      [CARD_THEME.section]: createSectionPalette
    },
    themes: {
      [CARD_THEME.glass]: {
        ...baseTheme,
        createThemeColors: CARD_THEME.glass,
        css: glassCss
      },
      [CARD_THEME.solid]: {
        ...baseTheme,
        createThemeColors: CARD_THEME.solid,
        padding: 16,
        titleFontSize: 15,
        css: glassCss
      },
      [CARD_THEME.tint]: {
        ...baseTheme,
        createThemeColors: CARD_THEME.tint,
        css: glassCss,
        hover: false,
        padding: '16px 20px',
        titleFontSize: 15,
        headerMarginBottom: 6,
        contentGap: 8
      },
      [CARD_THEME.accent]: {
        ...baseTheme,
        createThemeColors: CARD_THEME.accent,
        css: glassCss,
        accentBar: true,
        accentBarHeight: 3,
        accentBarOpacity: 0.85
      },
      [CARD_THEME.banner]: {
        accent: true,
        accentBar: false,
        color: '#4F46E5',
        radius: 15,
        padding: '16px 19px',
        borderWidth: 1,
        titleFontSize: 14,
        titleFontWeight: 600,
        titleLineHeight: '20px',
        descriptionFontSize: 12,
        mediaGap: 18,
        headerMarginBottom: 0,
        contentGap: 0,
        hover: false,
        createThemeColors: CARD_THEME.banner,
        css: bannerThemeCss
      },
      [CARD_THEME.panel]: {
        accent: false,
        accentBar: false,
        color: '#64748B',
        radius: 16,
        padding: '20px 20px 16px',
        borderWidth: 1,
        contentGap: 12,
        headerMarginBottom: 14,
        titleFontSize: 16,
        titleFontWeight: 700,
        titleLineHeight: '24px',
        hover: false,
        createThemeColors: CARD_THEME.panel,
        css: panelThemeCss
      },
      [CARD_THEME.section]: {
        accent: false,
        accentBar: false,
        color: SYSTEM_COLOR,
        radius: 12,
        // 左侧 24px 与标题 ::before left:-24px 对齐，竖条贴卡片左缘
        padding: '16px 20px 16px 24px',
        borderWidth: 1,
        contentGap: 0,
        headerMarginBottom: 16,
        titleFontSize: 20,
        titleFontWeight: 600,
        titleLineHeight: '24px',
        hover: false,
        createThemeColors: CARD_THEME.section,
        css: sectionThemeCss
      }
    }
  }
});

export default Card;
