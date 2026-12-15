import { Flex, Tooltip } from 'antd';
import classnames from 'classnames';
import { resolveAvatarNode } from '../resolveMedia';
import style from './style.module.scss';

const UserCard = ({ name, avatar, email, phone, description, menuOpen, extra }) => {
  const avatarNode = resolveAvatarNode(avatar, { size: 40 });
  if (!menuOpen) {
    // 收起态仅剩头像，用 Tooltip 补充身份信息，避免鼠标用户无从得知当前用户
    return (
      <Tooltip title={name || '-'} mouseEnterDelay={0.3}>
        {avatarNode}
      </Tooltip>
    );
  }
  return (
    <Flex gap={12} justify="center">
      {avatarNode}
      <Flex vertical>
        <div className={classnames('username', style['username'])}>{name || '-'}</div>
        <div className={classnames('user-description', style['user-description'])}>{email || phone || description || '-'}</div>
        {extra ? <div className={classnames('user-extra', style['user-extra'])}>{extra}</div> : null}
      </Flex>
    </Flex>
  );
};

export default UserCard;
