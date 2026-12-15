/** globalState.tsx 全局状态：页签、组织、头像、菜单 by:Leftyer dt:2024-08-06 */

import { createContext, useCallback, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { FileOutlined } from '@ant-design/icons';
import { transport } from '../transport.js';
import { getAvatar, buildMenuTree, toMenuRecords, pruneApproval, isRecord, DASHBOARD_TAG, type CurrentOrg, type GlobalTabItem, type MenuNode } from '../util.js';

/** ===================== 1. 页签 ===================== by:Leftyer dt:2024-08-06 */

/** Tab 上下文值 by:Leftyer dt:2024-08-06 */
interface GlobalTabContextValue {
    openTab: (item: GlobalTabItem) => void;
    closeTab: (key: string) => void;
    /** 关闭指定页签之外的全部页签，首页与不可关闭项保留 by:Leftyer dt:2024-08-06 */
    closeOtherTabs: (key: string) => void;
    closeAllTabs: () => void;
    activeTab: string;
    tabs: GlobalTabItem[];
    /** 重置页签，与 closeAllTabs 同实现，保留独立语义便于调用方区分场景 by:Leftyer dt:2024-08-06 */
    resetTabs: () => void;
    setActiveTab: (key: string) => void;
    /** 新建空白页签，供编辑器类模块使用 by:Leftyer dt:2024-08-06 */
    newBlankTab: () => void;
}

/** 全局 Tab Context by:Leftyer dt:2024-08-06 */
const GlobalTabContext = createContext<GlobalTabContextValue | undefined>(undefined);

/** Provider 属性 by:Leftyer dt:2024-08-06 */
interface GlobalTabProviderProps {
    children: ReactNode;
    defaultTab?: GlobalTabItem;
}

/** 全局 Tab Provider by:Leftyer dt:2024-08-06 */
export const GlobalTabProvider = ({ children, defaultTab }: GlobalTabProviderProps) => {
    /** 当前页签列表 by:Leftyer dt:2024-08-06 */
    const [tabs, setTabs] = useState<GlobalTabItem[]>(defaultTab ? [defaultTab] : []);

    /** 当前激活页签 key by:Leftyer dt:2024-08-06 */
    const [activeTab, setActiveTab] = useState<string>(defaultTab?.key ?? '');

    /** 打开或激活 Tab by:Leftyer dt:2024-08-06 */
    const openTab = useCallback((item: GlobalTabItem) => { setTabs(prev => (prev.some(t => t.key === item.key) ? prev.map(t => (t.key === item.key ? { ...t, ...item } : t)) : [...prev, item])); setActiveTab(item.key); }, []);

    /** 关闭指定标签页 by:Leftyer dt:2024-08-06 */
    const closeTab = useCallback((key: string) => setTabs(prev => (prev.find(t => t.key === key)?.closable === false ? prev : prev.filter(t => t.key !== key))), []);

    /** 关闭全部 Tab by:Leftyer dt:2024-08-06 */
    const closeAllTabs = useCallback(() => { setTabs(defaultTab ? [defaultTab] : []); setActiveTab(defaultTab?.key ?? ''); }, [defaultTab]);

    /** 关闭指定页签之外的全部页签 by:Leftyer dt:2024-08-06 */
    const closeOtherTabs = useCallback((key: string) => { setTabs(prev => prev.filter(t => t.key === DASHBOARD_TAG || t.closable === false || t.key === key)); setActiveTab(key); }, []);

    /** 重置页签，语义同关闭全部 by:Leftyer dt:2024-08-06 */
    const resetTabs = closeAllTabs;

    /** 新建空白页签：key 用时间戳，标签带序号 by:Leftyer dt:2024-08-06 */
    const newBlankTab = useCallback(() => openTab({ key: Date.now().toString(), label: `未命名-${tabs.length + 1}`, icon: <FileOutlined />, iconColor: '#d46b08' }), [openTab, tabs.length]);

    /** 实际激活 key by:Leftyer dt:2024-08-06 */
    const resolvedActive = tabs.some(t => t.key === activeTab) ? activeTab : (tabs[tabs.length - 1]?.key ?? '');

    return <GlobalTabContext value={{ tabs, activeTab: resolvedActive, setActiveTab, openTab, closeTab, closeOtherTabs, closeAllTabs, resetTabs, newBlankTab }}>{children}</GlobalTabContext>;
};

/** 全局 Tab Hook by:Leftyer dt:2024-08-06 */
export const useGlobalTab = () => { const ctx = useContext(GlobalTabContext); if (!ctx) throw new Error('useGlobalTab must be used within GlobalTabProvider'); return ctx; };

/** ===================== 2. 当前组织 ===================== by:Leftyer dt:2024-08-06 */

/** 当前组织 Context by:Leftyer dt:2024-08-06 */
const CurrentOrgContext = createContext<{ currentOrg: CurrentOrg | undefined; setCurrentOrg: Dispatch<SetStateAction<CurrentOrg | undefined>> } | undefined>(undefined);

/** 全局组织 Provider by:Leftyer dt:2024-08-06 */
export const CurrentOrgProvider = ({ children }: { children: ReactNode }) => {
    /** 当前选中组织 by:Leftyer dt:2024-08-06 */
    const [currentOrg, setCurrentOrg] = useState<CurrentOrg | undefined>(undefined); return <CurrentOrgContext value={{ currentOrg, setCurrentOrg }}>{children}</CurrentOrgContext>;
};

/** 全局组织 Hook by:Leftyer dt:2024-08-06 */
export const useCurrentOrg = () => { const ctx = useContext(CurrentOrgContext); if (!ctx) throw new Error('useCurrentOrg must be used within CurrentOrgProvider'); return ctx; };

/** ===================== 3. 头像 ===================== by:Leftyer dt:2024-08-06 */

/** 头像加载 Hook by:Leftyer dt:2024-08-06 */
export const useAvatar = (avatarPath: string | undefined, enabled = true, refreshToken?: boolean): { avatarSrc: string | undefined; setAvatarSrc: (src: string | undefined) => void } => {
    /** 头像 base64 by:Leftyer dt:2024-08-06 */
    const [avatarSrc, setAvatarSrc] = useState<string | undefined>(undefined);

    /** 变化时拉取 by:Leftyer dt:2024-08-06 */
    useEffect(() => { if (!enabled) { setAvatarSrc(undefined); return; } let cancelled = false; void (async () => { const url = await getAvatar(avatarPath); if (!cancelled) setAvatarSrc(url); })(); return () => { cancelled = true; }; }, [avatarPath, enabled, refreshToken]);

    return { avatarSrc, setAvatarSrc };
};

/** ===================== 4. 菜单 ===================== by:Leftyer dt:2024-08-06 */

/** 菜单加载状态 by:Leftyer dt:2024-08-06 */
type MenuLoadState = 'loading' | 'error' | 'ready';

/** 菜单上下文值 by:Leftyer dt:2024-08-06 */
interface MenuContextValue { menu: MenuNode[]; menuState: MenuLoadState; reload: () => void; activeNode?: MenuNode; activeRoot?: MenuNode; }

/** 全局菜单 Context by:Leftyer dt:2024-08-06 */
const MenuContext = createContext<MenuContextValue | undefined>(undefined);

/** 查找页签菜单 by:Leftyer dt:2024-08-06 */
const findNode = (nodes: MenuNode[], tag: string, top?: MenuNode): { node: MenuNode; root: MenuNode } | undefined => {
    for (const item of nodes) {
        const root = top ?? item;
        if (item.tag === tag) return { node: item, root };
        const found = findNode(item.children, tag, root);
        if (found) return found;
    }
    return undefined;
};

/** Provider 属性 by:Leftyer dt:2024-08-06 */
interface MenuProviderProps {
    children: ReactNode;
    /** 登录用户角色，由各端从自身认证状态注入 by:Leftyer dt:2024-08-06 */
    roles?: string[] | null;
}

/** 全局菜单 Provider by:Leftyer dt:2024-08-06 */
export const MenuProvider = ({ children, roles }: MenuProviderProps) => {
    /** 当前激活页签 key by:Leftyer dt:2024-08-06 */
    const { activeTab } = useGlobalTab();

    /** 菜单树 by:Leftyer dt:2024-08-06 */
    const [menu, setMenu] = useState<MenuNode[]>([]);

    /** 菜单加载状态 by:Leftyer dt:2024-08-06 */
    const [menuState, setMenuState] = useState<MenuLoadState>('loading');

    /** 重试计数 by:Leftyer dt:2024-08-06 */
    const [reloadToken, setReloadToken] = useState(0);

    /** 拉取菜单并成树 by:Leftyer dt:2024-08-06 */
    const loadMenu = useCallback(async (): Promise<MenuNode[] | undefined> => {
        /** 菜单按服务端快照的角色下发，请求不传角色 id；roles 仅作为切换角色后重新拉取的触发条件 by:Leftyer dt:2024-08-06 */
        void roles;
        try {
            const [res, flags] = await Promise.all([transport().getCategoryList(), transport().getFeatureFlags()]);
            if (res?.code !== 1) return undefined;
            /** 空数组即无授权菜单 by:Leftyer dt:2024-08-06 */
            const tree = buildMenuTree(toMenuRecords(res.data));
            /** 关闭时只隐藏入口 by:Leftyer dt:2024-08-06 */
            const enableApproval = isRecord(flags?.data) && flags.data.enableApproval === true;
            return enableApproval ? tree : pruneApproval(tree);
        } catch { return undefined; }
    }, [roles]);

    /** 角色就绪后拉取 by:Leftyer dt:2024-08-06 */
    useEffect(() => {
        if (!roles) { setMenu([]); setMenuState('loading'); return; }
        if (roles.length === 0) { setMenu([]); setMenuState('ready'); return; }
        let cancelled = false; void loadMenu().then(tree => {
            if (cancelled) return; setMenu(tree ?? []);
            setMenuState(tree ? 'ready' : 'error');
        }); return () => { cancelled = true; };
    }, [roles, loadMenu, reloadToken]);

    /** 重新加载菜单 by:Leftyer dt:2024-08-06 */
    const reload = useCallback(() => { setMenuState('loading'); setReloadToken(value => value + 1); }, []);

    /** 页签所属菜单 by:Leftyer dt:2024-08-06 */
    const found = findNode(menu, activeTab);
    return <MenuContext value={{ menu, menuState, reload, activeNode: found?.node, activeRoot: found?.root }}>{children}</MenuContext>;
};

/** 全局菜单 Hook by:Leftyer dt:2024-08-06 */
export const useMenu = () => { const ctx = useContext(MenuContext); if (!ctx) throw new Error('useMenu must be used within MenuProvider'); return ctx; };

/** 安全取菜单重载：不在 MenuProvider 内时返回 undefined，供页面按需触发刷新 by:Leftyer dt:2024-08-06 */
export const useMenuReload = (): (() => void) | undefined => useContext(MenuContext)?.reload;
