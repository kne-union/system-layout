/** 系统卡片主题名（包加载时自动合并进 preset） */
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

/** 预置外观主题名（可用 BOX_THEME.* 或同名字符串 theme） */
export const BOX_THEME = {
  ribbon: 'ribbon',
  inset: 'inset',
  halo: 'halo',
  split: 'split'
};
