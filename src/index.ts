/** index.ts 对外出口 by:Leftyer dt:2024-08-06 */

export * from './notify.js';
export * from './page.js';
export * from './transport.js';
export * from './httpTransport.js';
export * from './tokens.js';
export * from './styles.js';
export * from './util.js';
export * from './kitTypes.generated.js';
export * from './pageUtil.js';
export * from './store/globalState.js';
export * from './store/auth.js';
export { default as AppErrorBoundary } from './components/AppErrorBoundary.js';
/** 活动栏三件套与页签条只由 KitViewLayout 内部组装，宿主不单独引用，故不进出口 by:Leftyer dt:2026-12-23 */
export { TabContextMenu, TabLabel, openTabMenu, type TabContextMenuState } from './components/TabBarPlugin.js';
export { default as KitViewLayout, KitShellLayout, type KitShellLayoutProps } from './components/Layout/KitViewLayout.js';
export { default as TreeSider, type ProjectFile, type ProjectItem, type TreeSiderCategory, type TreeSiderInlineCreate, type TreeSiderInlineRename, type TreeSiderProps } from './components/Layout/TreeSider.js';
export { default as ModuleNavBar, type ModuleNavBarProps, type ModuleNavItem } from './components/Layout/ModuleNavBar.js';
export { ForbiddenPage, LazyPage, LazySuspense, ModulePlaceholder, NotFoundPage, PageLoading, ROUTE_HOME } from './components/PageStatus.js';
export { default as HeaderLayout, type HeaderUser } from './components/Layout/HeaderLayout.js';
/** 设置弹框（个人信息/改密/检查更新）由 HeaderLayout 内部挂载，宿主只调 HeaderLayout by:Leftyer dt:2026-12-23 */
export { default as CaptchaPlugin, type CaptchaHandle } from './components/CaptchaPlugin.js';
export { default as ExportPlugin, type SaveFileBoxQuery, type ExportTexts } from './components/ExportPlugin.js';
export * from './views/types.js';
export { default as LogInfoView } from './views/setting/LogInfoView.js';
export { default as DictInfoView } from './views/setting/DictInfoView.js';
export { default as ActionInfoView } from './views/setting/ActionInfoView.js';
export { default as UserInfoView } from './views/setting/UserInfoView.js';
export { default as RoleInfoView } from './views/setting/RoleInfoView.js';
export { default as OrgInfoView } from './views/setting/OrgInfoView.js';
export { default as MenuInfoView } from './views/setting/MenuInfoView.js';
export { default as ApprovalFlowView } from './views/approval/ApprovalFlowView.js';
export { default as ApprovalTaskView } from './views/approval/ApprovalTaskView.js';
export { default as ApprovalRecordView } from './views/approval/ApprovalRecordView.js';
export { default as LoginView, loginAccountKind, type LoginViewProps, type LoginResult } from './views/auth/LoginView.js';