/** ModuleNavBar.tsx 活动栏图标条：数据驱动，顶部与底部通用 by:Leftyer dt:2026-12-15 */

import { Tooltip } from 'antd';
import * as Icons from '@ant-design/icons';
import type { ReactNode } from 'react';
import { ViewStyle, TOOLTIP_RIGHT } from '../../styles.js';
import { resolveIcon } from '../../util.js';

/** 活动栏导航项最小契约：只要 id、title、icon 三项 by:Leftyer dt:2026-12-15 */
export interface ModuleNavItem { id?: string; title?: string; icon?: string; }

/** 活动栏属性 by:Leftyer dt:2026-12-15 */
export interface ModuleNavBarProps<T extends ModuleNavItem> {
    /** 导航项 by:Leftyer dt:2026-12-15 */
    items: T[];
    /** 当前激活项 id by:Leftyer dt:2026-12-15 */
    activeId: string;
    /** 选中回调，回传原始项便于调用方取业务字段 by:Leftyer dt:2026-12-15 */
    onSelect: (item: T) => void;
}

/** 活动栏图标条主组件 by:Leftyer dt:2026-12-15 */
export default function ModuleNavBar<T extends ModuleNavItem>({ items, activeId, onSelect }: ModuleNavBarProps<T>): ReactNode {
    return (<>{items.map(item => (
        <Tooltip key={item.id ?? item.title} title={item.title} {...TOOLTIP_RIGHT}>
            <div style={ViewStyle.navIcon(activeId === item.id)} onClick={() => onSelect(item)}>
                {resolveIcon(Icons, item.icon)}
                <span style={ViewStyle.iconLabel}>{item.title?.slice(0, 4)}</span>
            </div>
        </Tooltip>
    ))}</>);
}