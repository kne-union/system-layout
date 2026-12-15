import { useState } from 'react';
import { Dropdown } from 'antd';
import { CheckOutlined, DownOutlined } from '@ant-design/icons';
import classnames from 'classnames';
import style from './style.module.scss';

const ModuleIcon = ({ item }) => (item.icon ? <span className={classnames(style['module-icon'], item.tone && style[`tone-${item.tone}`])}>{item.icon}</span> : null);

/**
 * 菜单头部堆叠容器：通常放 userCard + ModuleSwitcher。
 * 业务也可自行用同等结构，仅引用本组件样式类名。
 */
export const MenuHeaderStack = ({ menuOpen = true, className, children }) => <div className={classnames(style['header-stack'], !menuOpen && style['header-stack-collapsed'], 'menu-header-stack', className)}>{children}</div>;

/**
 * 侧栏子系统切换：展示当前模块，下拉切换。
 * 业务数据与跳转由外部传入；本组件只负责交互与样式。
 *
 * modules: [{ key, label, description?, icon?, tone?: 'indigo'|'teal'|'amber', disabled? }]
 */
const ModuleSwitcher = ({ menuOpen = true, modules = [], activeKey, onChange, currentHint, switchCaption, className }) => {
  const [open, setOpen] = useState(false);
  const active = modules.find(item => item.key === activeKey) || modules[0];
  if (!modules.length || !active) {
    return null;
  }

  const panel = (
    <div className={style.panel} role="listbox" aria-label="modules">
      {switchCaption ? <div className={style['panel-caption']}>{switchCaption}</div> : null}
      {modules.map(item => {
        const selected = item.key === active.key;
        return (
          <button
            key={item.key}
            type="button"
            role="option"
            aria-selected={selected}
            disabled={item.disabled}
            className={classnames(style.option, selected && style.selected, item.disabled && style.disabled)}
            onClick={() => {
              if (item.disabled || selected) {
                setOpen(false);
                return;
              }
              onChange?.(item.key);
              setOpen(false);
            }}
          >
            <ModuleIcon item={item} />
            <span className={style['option-main']}>
              <span className={style['option-title']}>{item.label}</span>
              {item.description ? <span className={style['option-desc']}>{item.description}</span> : null}
            </span>
            {selected ? <CheckOutlined className={style.check} /> : <span className={style['check-slot']} />}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className={classnames(style.root, !menuOpen && style.collapsed, open && style.open, 'module-switcher', className)}>
      <Dropdown open={open} onOpenChange={setOpen} popupRender={() => panel} trigger={['click']} placement="bottomLeft" overlayClassName={style.overlay} getPopupContainer={() => document.body}>
        <button type="button" className={classnames(style.trigger, 'module-switcher-trigger')} aria-haspopup="listbox" aria-expanded={open} title={active.label}>
          <ModuleIcon item={active} />
          {menuOpen ? (
            <>
              <span className={style['trigger-text']}>
                {currentHint ? <span className={style['trigger-hint']}>{currentHint}</span> : null}
                <span className={style['trigger-label']}>{active.label}</span>
              </span>
              <DownOutlined className={style['trigger-arrow']} />
            </>
          ) : (
            <DownOutlined className={style['collapsed-caret']} />
          )}
        </button>
      </Dropdown>
    </div>
  );
};

ModuleSwitcher.MenuHeaderStack = MenuHeaderStack;

export default ModuleSwitcher;
