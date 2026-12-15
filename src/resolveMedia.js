import { isValidElement } from 'react';
import { Avatar } from 'antd';

/**
 * 将 logo 规范为可渲染节点。
 * - undefined：默认 logo
 * - null / false：不显示
 * - ReactNode：原样渲染（由业务传入）
 * - string：当作图片 URL
 * - { src }：兼容旧对象写法（不再支持 id / react-file）
 */
export const resolveLogoNode = (logo, { defaultSrc, onError } = {}) => {
  if (logo === null || logo === false) {
    return null;
  }
  if (logo === undefined) {
    return defaultSrc ? <img src={defaultSrc} alt="" onError={onError} /> : null;
  }
  if (isValidElement(logo)) {
    return logo;
  }
  if (typeof logo === 'string' && logo) {
    return <img src={logo} alt="" onError={onError} />;
  }
  if (logo && typeof logo === 'object' && logo.src) {
    return <img src={logo.src} alt="" onError={onError} />;
  }
  return null;
};

/**
 * 将头像规范为可渲染节点。
 * - ReactNode：原样渲染
 * - string：antd Avatar + src
 * - 其余：默认 Avatar 占位
 */
export const resolveAvatarNode = (avatar, { size = 40, alt = 'avatar', className } = {}) => {
  if (isValidElement(avatar)) {
    return avatar;
  }
  if (typeof avatar === 'string' && avatar) {
    return <Avatar className={className} src={avatar} size={size} alt={alt} />;
  }
  return <Avatar className={className} size={size} alt={alt} />;
};
