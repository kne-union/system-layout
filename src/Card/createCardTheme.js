import { preset } from '@kne/react-box';

/**
 * 读取当前已合并的 card 主题配置（预置外观 + 系统主题 + 业务 preset）
 * @param {string} name 主题名
 * @returns {object|undefined}
 */
export const getCardTheme = name => {
  if (!name) {
    return undefined;
  }
  const theme = preset()?.card?.themes?.[name];
  return theme ? { ...theme } : undefined;
};

/**
 * 列出当前全部 card 主题名
 * @returns {string[]}
 */
export const listCardThemes = () => Object.keys(preset()?.card?.themes || {});

/**
 * 基于已有主题（或空对象）注册/覆盖业务 card 主题；内部走同一 `preset`，优先级高于包内置。
 *
 * @param {object} options
 * @param {string} options.name 新主题名（必填）
 * @param {string} [options.base] 继承的主题名（如 CARD_THEME.glass）
 * @param {string} [options.css] 追加的 css（与 base.css 拼接）
 * @param {object} [options.rest] 其余字段浅合并进主题（后写覆盖）
 * @returns {string} 注册的主题名
 *
 * @example
 * createCardTheme({ name: 'frostTall', base: CARD_THEME.glass, css: '& { height: 100%; }' });
 */
export const createCardTheme = ({ name, base, css, ...rest } = {}) => {
  if (!name || typeof name !== 'string') {
    throw new Error('createCardTheme: name is required');
  }
  const baseTheme = base ? getCardTheme(base) || {} : {};
  const next = {
    ...baseTheme,
    ...rest,
    css: [baseTheme.css, css].filter(Boolean).join('\n')
  };
  preset({
    card: {
      themes: {
        [name]: next
      }
    }
  });
  return name;
};
