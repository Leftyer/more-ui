/** PageStatus.tsx 页面加载、懒加载与异常状态 by:Leftyer dt:2026-12-15 */

import { lazy, Suspense, useMemo, type ComponentType, type ReactNode } from 'react';
import { Button, Empty, Result, Spin } from 'antd';
import { fullScreenCenterStyle, fullScreenColumnStyle, loadingTipStyle } from '../tokens.js';
import { ViewStyle } from '../styles.js';

/** 首页路由：与门户及十库的路由约定一致 by:Leftyer dt:2026-12-15 */
export const ROUTE_HOME = '/home';

/** 返回首页：整页跳转，403/404 在 Router 外时最稳 by:Leftyer dt:2026-12-15 */
const goHome = () => { window.location.href = ROUTE_HOME; };

/** 全局页面加载占位：居中 Spin 与提示文字 by:Leftyer dt:2026-12-15 */
export const PageLoading = (): ReactNode => (<div style={fullScreenColumnStyle}><Spin size="large" /><div style={loadingTipStyle}>页面加载中...</div></div>);

/** 统一 Suspense 加载占位包装 by:Leftyer dt:2026-12-15 */
export const LazySuspense = ({ children }: { children: ReactNode }): ReactNode => <Suspense fallback={<PageLoading />}>{children}</Suspense>;

/** 403 无权限页面 by:Leftyer dt:2026-12-15 */
export const ForbiddenPage = (): ReactNode => (<div className="no-drag" style={fullScreenCenterStyle}><Result status="403" title="403" subTitle="您当前角色无权访问该页面，请联系管理员。" extra={<Button type="primary" onClick={goHome}>返回首页</Button>} /></div>);

/** 404 页面不存在 by:Leftyer dt:2026-12-15 */
export const NotFoundPage = (): ReactNode => (<div className="no-drag" style={fullScreenCenterStyle}><Result status="404" title="404" subTitle="您访问的页面不存在或已被移除。" extra={<Button type="primary" onClick={goHome}>返回首页</Button>} /></div>);

/** 懒加载视图包装：无模块返回 404，否则 Suspense 包裹 by:Leftyer dt:2026-12-15 */
export const LazyPage = ({ mod }: { mod?: () => Promise<{ default: ComponentType }> }): ReactNode => {
    const Page = useMemo(() => (mod ? lazy(mod) : null), [mod]);
    return Page ? <LazySuspense><Page /></LazySuspense> : <NotFoundPage />;
};

/** 模块子项建设中占位页 by:Leftyer dt:2026-12-15 */
export const ModulePlaceholder = ({ title }: { title?: string }): ReactNode => (<div style={ViewStyle.placeholder}><Empty description={title ? `「${title}」功能建设中，敬请期待` : '功能建设中'} image={Empty.PRESENTED_IMAGE_SIMPLE} /></div>);