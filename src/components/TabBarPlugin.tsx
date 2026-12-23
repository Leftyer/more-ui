/** TabBarPlugin.tsx 页签组件与标签件 by:Leftyer dt:2024-08-06 */

import { useEffect, useState, type ReactNode } from 'react';
import { Tabs, type TabsProps } from 'antd';
import * as Icons from '@ant-design/icons';
import { useGlobalTab } from '../store/globalState.js';
import { ViewStyle } from '../styles.js';
import { NO_DRAG_CLASS } from '../tokens.js';
import { resolveIcon, type GlobalTabItem } from '../util.js';

/** 标签页右键菜单位置 by:Leftyer dt:2024-08-06 */
export interface TabContextMenuState { x: number; y: number; }

/** 单例监听器：仅一个 TabContextMenu 挂载时生效，卸载时置空 by:Leftyer dt:2024-08-06 */
let openListener: ((state: TabContextMenuState) => void) | null = null;

/** 由 TabLabel 右键触发；同一时刻只有一个菜单实例响应 by:Leftyer dt:2024-08-06 */
export function openTabMenu(x: number, y: number): void { openListener?.({ x, y }); }

/** 标签页右键菜单：仅保留关闭全部 by:Leftyer dt:2024-08-06 */
export function TabContextMenu({ onCloseAll }: { onCloseAll: () => void }): ReactNode {
    /** 右键菜单位置，null 表示未打开 by:Leftyer dt:2024-08-06 */
    const [state, setState] = useState<TabContextMenuState | null>(null);
    /** 鼠标悬停"关闭全部"项 by:Leftyer dt:2024-08-06 */
    const [hovered, setHovered] = useState(false);
    /** 注册/注销全局右键菜单监听器 by:Leftyer dt:2024-08-06 */
    useEffect(() => { openListener = setState; return () => { openListener = null; }; }, []);
    if (!state) return null;
    return (<div style={ViewStyle.contextMenu(state.x, state.y)} onMouseLeave={() => { setState(null); setHovered(false); }}>
        <div style={hovered ? ViewStyle.contextMenuItemHover : ViewStyle.contextMenuItem} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={() => { onCloseAll(); setState(null); }}><Icons.CloseCircleOutlined /> 关闭全部</div>
    </div>);
}

/** 标签页标签：图标渲染 + 右键菜单触发 by:Leftyer dt:2024-08-06 */
export function TabLabel({ tab }: { tab: GlobalTabItem }): ReactNode {
    return (<div style={ViewStyle.tabLabel} onContextMenu={e => { e.preventDefault(); openTabMenu(e.clientX, e.clientY); }}>{tab.iconName ? resolveIcon(Icons, tab.iconName) : <span style={ViewStyle.tabIconColor(tab.iconColor)}>{tab.icon}</span>}{tab.label}</div>);
}

/** 主组件 by:Leftyer dt:2024-08-06 */
export default function TabBarPlugin(): ReactNode {
    const { tabs, activeTab, closeTab, closeAllTabs, setActiveTab } = useGlobalTab();

    /** 页签条参数 by:Leftyer dt:2024-08-06 */
    const tabProps: TabsProps = { activeKey: activeTab, size: 'small', type: 'editable-card', hideAdd: true, onChange: setActiveTab, onEdit: (key, action) => { if (action === 'remove') closeTab(String(key)); }, items: tabs.map(tab => ({ key: tab.key, closable: tab.closable !== false, label: <TabLabel tab={tab} /> })) };

    return (<><div className={NO_DRAG_CLASS} style={ViewStyle.kitTabWrap}><Tabs {...tabProps} style={ViewStyle.kitTab} tabBarStyle={ViewStyle.tabBarStyle} /></div>
        {/** 页签右键菜单 by:Leftyer dt:2024-08-06 */}
        <TabContextMenu onCloseAll={closeAllTabs} /></>);
}