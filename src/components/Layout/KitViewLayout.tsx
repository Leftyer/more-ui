/** KitViewLayout.tsx 布局：自包含版与纯壳版 by:Leftyer dt:2024-08-06 */

import type { ReactNode } from 'react';
import { Layout, Tabs, type TabsProps } from 'antd';
import { ViewStyle } from '../../styles.js';
import { NO_DRAG_CLASS } from '../../tokens.js';
import TabBarPlugin from '../TabBarPlugin.js';
import { ActivityTopPlugin, ActivityBottomPlugin, MenuSiderPlugin } from '../ActivityBarPlugin.js';
import { useGlobalTab, useMenu } from '../../store/globalState.js';
import { DASHBOARD_TAG } from '../../util.js';

const { Content } = Layout;

/** 自包含布局参数 by:Leftyer dt:2024-08-06 */
interface KitViewLayoutProps { children: ReactNode; }

/** 自包含布局：页签、活动栏、菜单侧栏全部内接全局状态 by:Leftyer dt:2024-08-06 */
export default function KitViewLayout({ children }: KitViewLayoutProps): ReactNode {
    const { activeTab } = useGlobalTab();
    const { menuState } = useMenu();
    const showSider = menuState === 'ready' && activeTab !== DASHBOARD_TAG;
    return (<div style={ViewStyle.kitRoot}><div style={ViewStyle.kitHeader}><TabBarPlugin /></div><div style={ViewStyle.kitBody}><div className={NO_DRAG_CLASS} style={ViewStyle.kitIconBar}><div style={ViewStyle.kitIconGroup}><ActivityTopPlugin /></div><div style={ViewStyle.kitBottomIcon}><ActivityBottomPlugin /></div></div>{showSider && (<div className={NO_DRAG_CLASS} style={ViewStyle.kitSider} onWheel={e => e.stopPropagation()}><MenuSiderPlugin /></div>)}<Content className={NO_DRAG_CLASS} style={ViewStyle.kitContentBase}>{children}</Content></div></div>);
}

/** 纯壳布局参数：不持有业务状态，页签、图标、侧栏、内容全部由宿主注入 by:Leftyer dt:2024-08-06 */
export interface KitShellLayoutProps {
    /** 内容区 by:Leftyer dt:2024-08-06 */
    contentArea: ReactNode;
    /** 顶部图标区 by:Leftyer dt:2024-08-06 */
    topIcon?: ReactNode;
    /** 左下图标区 by:Leftyer dt:2024-08-06 */
    bottomIcon?: ReactNode;
    /** 侧栏内容 by:Leftyer dt:2024-08-06 */
    siderArea?: ReactNode;
    /** 页签左侧菜单条 by:Leftyer dt:2024-08-06 */
    menuItems?: ReactNode;
    /** 页签参数 by:Leftyer dt:2024-08-06 */
    tabProps?: TabsProps;
    /** 是否显示侧栏 by:Leftyer dt:2024-08-06 */
    showSider?: boolean;
    /** 内容区下方的常驻面板 by:Leftyer dt:2024-08-06 */
    bottomPanel?: ReactNode;
    /** 侧栏宽度，未传时用默认宽度 by:Leftyer dt:2024-08-06 */
    siderWidth?: number;
}

/** 纯壳布局：顶部页签 + 图标栏 + 侧栏 + 内容区 by:Leftyer dt:2024-08-06 */
export function KitShellLayout({ contentArea, topIcon, bottomIcon, siderArea, menuItems, tabProps, showSider = true, bottomPanel, siderWidth }: KitShellLayoutProps): ReactNode {
    return (<div style={ViewStyle.kitRoot}>
        <div style={ViewStyle.kitHeader}>{menuItems && <div style={ViewStyle.kitMenuBar}>{menuItems}</div>}<div className={NO_DRAG_CLASS} style={ViewStyle.kitTabWrap}><Tabs {...tabProps} style={ViewStyle.kitTab} tabBarStyle={ViewStyle.tabBarStyle} /></div></div>
        <div style={ViewStyle.kitBody}>
            <div className={NO_DRAG_CLASS} style={ViewStyle.kitIconBar}><div style={ViewStyle.kitIconGroup}>{topIcon}</div><div style={ViewStyle.kitBottomIcon}>{bottomIcon}</div></div>
            {showSider && <div className={NO_DRAG_CLASS} style={ViewStyle.kitSiderWithWidth(siderWidth)} onWheel={e => e.stopPropagation()}>{siderArea}</div>}
            <Content className={NO_DRAG_CLASS} style={ViewStyle.kitContentBase}>{bottomPanel ? (<div style={ViewStyle.kitBottomWrap}><div style={ViewStyle.kitContentScroll}>{contentArea}</div>{bottomPanel}</div>) : contentArea}</Content>
        </div>
    </div>);
}