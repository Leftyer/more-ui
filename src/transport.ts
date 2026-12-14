/** transport.ts 后端传输抽象：共享层只认接口，Web 走 HTTP、桌面走 Wails 绑定 by:Leftyer dt:2024-08-06 */

import type { SysCategoryQuery } from './kitTypes.generated.js';

/** 接口统一返回 by:Leftyer dt:2024-08-06 */
export interface APIResult<T = unknown> { code?: number; message?: string; data?: T }

/** 菜单查询：只暴露菜单页与权限树实际使用的过滤字段，角色权限一律取服务端快照，不接受前端传入 by:Leftyer dt:2024-08-06 */
export type MenuQuery = Pick<SysCategoryQuery, 'categoryType' | 'categoryStatus' | 'categoryTypeIn' | 'idIn'>;

/** 后端传输契约，随共享层下移逐项扩 by:Leftyer dt:2024-08-06 */
export interface MoreTransport {
    /** 分类/菜单列表 by:Leftyer dt:2024-08-06 */
    getCategoryList: (query?: MenuQuery) => Promise<APIResult>;
    /** 功能开关 by:Leftyer dt:2024-08-06 */
    getFeatureFlags: () => Promise<APIResult>;
    /** 头像原始返回 by:Leftyer dt:2024-08-06 */
    getAvatarRaw: (filename: string) => Promise<APIResult>;
    /** 同步当前用户信息 by:Leftyer dt:2024-08-06 */
    syncCurrentUserInfo: (model?: unknown) => Promise<APIResult>;
    /** 当前登录人按钮级授权 by:Leftyer dt:2024-08-06 */
    getCurrentPermis: () => Promise<APIResult>;
    /** 系统信息：产品名与当前版本 by:Leftyer dt:2024-08-06 */
    getSysInfo?: () => Promise<APIResult<{ productName?: string; currentVersion?: string }>>;
    /** 检查最新版本 by:Leftyer dt:2024-08-06 */
    checkLatestVersion?: () => Promise<APIResult<{ hasUpdate?: boolean; currentVersion?: string; latestVersion?: string }>>;
    /** 窗口控制，桌面端实现 min/max/close，Web 端不实现 by:Leftyer dt:2024-08-06 */
    boxControl?: (cmd: string) => Promise<void>;
    /** 设置窗口标题 by:Leftyer dt:2024-08-06 */
    setWindowTitle?: (title: string) => Promise<void>;
    /** 设置窗口尺寸，桌面端实现，Web 端不实现 by:Leftyer dt:2024-08-06 */
    setWindowSize?: (width: number, height: number) => Promise<void>;
    /** 数据字典列表，用于按字典键读取版本号等配置 by:Leftyer dt:2024-08-06 */
    getDictList?: (query: { dickey?: string }) => Promise<APIResult<{ dicVal?: string }[]>>;
    /** 按模块重建种子数据 by:Leftyer dt:2024-08-06 */
    resetModules?: (modules: string[]) => Promise<APIResult>;
    /** 修改密码 by:Leftyer dt:2024-08-06 */
    upPwd?: (userId: string, oldPwd: string, newPwd: string) => Promise<APIResult>;
    /** 上传头像，返回新的头像文件名 by:Leftyer dt:2024-08-06 */
    upAvatar?: (userId: string, fileData: string, ext: string) => Promise<APIResult>;
    /** 读取令牌，仅 HTTP 宿主实现；桌面端不注册即视为无令牌 by:Leftyer dt:2024-08-06 */
    getToken?: () => Promise<string | null>;
    /** 写入令牌，仅 HTTP 宿主实现；桌面端不注册即忽略 by:Leftyer dt:2024-08-06 */
    setToken?: (token: string | null) => Promise<void>;
}

let current: MoreTransport | undefined;

/** 注册实现，各端启动时调用一次 by:Leftyer dt:2024-08-06 */
export const configureTransport = (impl: MoreTransport): void => { current = impl; };

/** 取传输实现，未注册即抛错，避免静默空数据 by:Leftyer dt:2024-08-06 */
export const transport = (): MoreTransport => { if (!current) throw new Error('[more-ui] 未注册 MoreTransport，启动时请调用 configureTransport'); return current; };
