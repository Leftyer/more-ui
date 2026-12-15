/** HeaderLayout.tsx 顶部布局 by:Leftyer dt:2024-08-06 */

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Layout, Row, Col, Button, Space, Modal, Avatar, Dropdown, Select, Typography } from 'antd';
import { HomeOutlined, MinusOutlined, BorderOutlined, CloseOutlined, MoreOutlined, KeyOutlined, UserOutlined, LogoutOutlined, CloudDownloadOutlined, ReloadOutlined } from '@ant-design/icons';
import { ViewStyle } from '../../styles.js';
import { PLACEHOLDER, type CurrentOrg } from '../../util.js';
import { failToast, toastCode } from '../../notify.js';
import { transport } from '../../transport.js';
import { useAvatar, useCurrentOrg } from '../../store/globalState.js';
import UserInfoPlugin, { type UserInfoUser } from '../UserInfoPlugin.js';
import UpPwdPlugin from '../UpPwdPlugin.js';
import UpgradeVersionPlugin from '../UpgradeVersionPlugin.js';

const { Header } = Layout; const { Text } = Typography;

/** 顶部布局用户契约：复用个人信息契约 by:Leftyer dt:2024-08-06 */
export type HeaderUser = Pick<UserInfoUser, 'id' | 'accountNo' | 'phone' | 'wkNo' | 'avatar'> & { orgList?: CurrentOrg[] | null };

/** 顶部布局参数 by:Leftyer dt:2024-08-06 */
interface HeaderLayoutProps {
    /** 当前登录用户 by:Leftyer dt:2024-08-06 */
    user: HeaderUser | null;
    /** 退出登录，由宿主清理认证状态并跳登录页 by:Leftyer dt:2024-08-06 */
    onLogout: () => void | Promise<void>;
    /** 改密成功后的回调，通常与 onLogout 相同 by:Leftyer dt:2024-08-06 */
    onPasswordChanged?: () => void | Promise<void>;
    /** 头像变更后回调，由宿主写回登录缓存 by:Leftyer dt:2024-08-06 */
    onAvatarChange?: (path: string) => void;
    /** 恢复初始化要清空的模块 by:Leftyer dt:2024-08-06 */
    resetModules?: string[];
    /** 恢复初始化的补充说明，如“命令大全” by:Leftyer dt:2024-08-06 */
    resetExtraText?: string;
    /** 显示最小化/最大化按钮，桌面端传 true by:Leftyer dt:2024-08-06 */
    windowButtons?: boolean;
    /** 产品名兜底，接口取不到时使用 by:Leftyer dt:2024-08-06 */
    productName?: string;
    /** 版本号字典键，传入后优先按字典读取，未配置时回落系统信息 by:Leftyer dt:2024-08-06 */
    versionDictKey?: string;
    /** 首屏窗口尺寸，桌面端传入后调用 setWindowSize by:Leftyer dt:2024-08-06 */
    windowSize?: { width: number; height: number };
    /** 是否显示恢复初始化入口，默认显示 by:Leftyer dt:2024-08-06 */
    showReset?: boolean;
    /** 主页跳转，传入后渲染「主页」按钮；门户需要回首页，子库单模块场景不传 by:Leftyer dt:2024-08-06 */
    onNavHome?: () => void;
}

/** 主组件 by:Leftyer dt:2024-08-06 */
export default function HeaderLayout({ user, onLogout, onPasswordChanged, onAvatarChange, resetModules, resetExtraText, windowButtons = false, productName: fallbackName = 'more', versionDictKey, windowSize, showReset = true, onNavHome }: HeaderLayoutProps): ReactNode {
    /** 当前组织上下文 by:Leftyer dt:2024-08-06 */
    const { currentOrg, setCurrentOrg } = useCurrentOrg();

    /** 产品名称 by:Leftyer dt:2024-08-06 */
    const [productName, setProductName] = useState(fallbackName);

    /** 当前版本号 by:Leftyer dt:2024-08-06 */
    const [currentVersion, setCurrentVersion] = useState('');

    /** 个人信息弹窗开关 by:Leftyer dt:2024-08-06 */
    const [profileOpen, setProfileOpen] = useState(false);

    /** 检查更新弹窗开关 by:Leftyer dt:2024-08-06 */
    const [upgradeOpen, setUpgradeOpen] = useState(false);

    /** 修改密码弹窗开关 by:Leftyer dt:2024-08-06 */
    const [upPwdOpen, setUpUpPwdOpen] = useState(false);

    /** 头像 base64 by:Leftyer dt:2024-08-06 */
    const { avatarSrc: headerAvatarSrc } = useAvatar(user?.avatar, true, profileOpen);

    /** 组织下拉选项 by:Leftyer dt:2024-08-06 */
    const orgOptions = useMemo(() => (user?.orgList ?? []).map(o => ({ label: o.orgName, value: o.orgId })), [user?.orgList]);

    /** 组织跟随用户 by:Leftyer dt:2024-08-06 */
    useEffect(() => { const list = user?.orgList ?? []; if (list.length === 0) { setCurrentOrg(undefined); return; } setCurrentOrg(prev => (prev && list.some(o => o.orgId === prev.orgId)) ? prev : list[0]); }, [user?.id, user?.orgList, setCurrentOrg]);

    /** 关闭窗口 by:Leftyer dt:2024-08-06 */
    const handleClose = () => Modal.confirm({ title: '信息', content: '确定要退出系统吗？', centered: true, okText: '确定', cancelText: '取消', onOk: () => { void transport().boxControl?.('close'); } });

    /** 恢复初始化 by:Leftyer dt:2024-08-06 */
    const handleReset = useCallback(() => {
        Modal.confirm({
            title: '恢复初始化',
            content: (<Space orientation="vertical" size={4}><Text>将清空 用户、组织、角色、权限、菜单、日志{resetExtraText ? `、${resetExtraText}` : ''}，并按种子数据重建。</Text><Text type="danger">账号恢复为初始账号，完成后需重新登录，此操作不可撤销。</Text></Space>),
            centered: true, okText: '恢复', cancelText: '取消', okButtonProps: { danger: true },
            onOk: async () => { try { const reset = transport().resetModules; if (!reset) throw new Error('当前端未接入恢复初始化'); if (toastCode(await reset(resetModules ?? []), '恢复初始化完成')) await onLogout(); } catch (error) { failToast(error, '恢复初始化失败'); } }
        });
    }, [onLogout, resetExtraText, resetModules]);

    /** 首屏取产品信息并设置窗口标题 by:Leftyer dt:2024-08-06 */
    const winWidth = windowSize?.width; const winHeight = windowSize?.height;
    useEffect(() => {
        let cancelled = false;
        void (async () => {
            let title = fallbackName;
            try {
                const res = await transport().getSysInfo?.();
                if (res?.code === 1 && res.data) { title = res.data.productName || fallbackName; if (!cancelled) { setProductName(title); setCurrentVersion(res.data.currentVersion || '离线'); } }
                /** 版本号优先取数据字典，字典未配置时保留系统信息回填 by:Leftyer dt:2024-08-06 */
                if (versionDictKey) { const dict = await transport().getDictList?.({ dickey: versionDictKey }); if (!cancelled && dict?.code === 1 && dict.data && dict.data.length > 0) setCurrentVersion(dict.data[0].dicVal || '离线'); }
            } catch (e) { console.error('获取系统信息失败：', e); }
            if (cancelled) return;
            void transport().setWindowTitle?.(title);
            if (winWidth && winHeight) void transport().setWindowSize?.(winWidth, winHeight);
        })();
        return () => { cancelled = true; };
    }, [fallbackName, versionDictKey, winWidth, winHeight]);

    /** 右上角下拉菜单项 by:Leftyer dt:2024-08-06 */
    const menuItems = useMemo(() => [
        { key: 'upPwd', icon: <KeyOutlined />, label: '修改密码', onClick: () => setUpUpPwdOpen(true) },
        ...(showReset ? [{ key: 'reset', icon: <ReloadOutlined />, label: '恢复初始化', onClick: handleReset }] : []),
        { key: 'checkUpdate', icon: <CloudDownloadOutlined />, label: '检查新版本', onClick: () => setUpgradeOpen(true) },
        { type: 'divider' as const },
        { key: 'logout', icon: <LogoutOutlined />, danger: true, label: '退出登录', onClick: () => void onLogout() }], [handleReset, onLogout, showReset]);

    return (<><Header style={ViewStyle.header}>
        <Row justify="space-between" align="middle" style={ViewStyle.headerRow}>
            <Col style={ViewStyle.headerCol}><Space size={16} style={ViewStyle.headerSpace}><img src="/logo.png" alt="Logo" style={ViewStyle.logo} onClick={() => window.location.reload()} /><span>{productName}{currentVersion && <span style={ViewStyle.version}>{currentVersion}</span>}</span>{onNavHome && <Button icon={<HomeOutlined />} style={ViewStyle.windowButton} onClick={onNavHome}>主页</Button>}</Space></Col>
            <Col style={ViewStyle.headerCol}>
                <Space size={0} style={ViewStyle.headerSpace}>
                    {orgOptions.length > 0 && (<Select<string> size="small" value={currentOrg?.orgId} onChange={val => setCurrentOrg((user?.orgList ?? []).find(o => o.orgId === val))} options={orgOptions} style={ViewStyle.orgSelect} placement="bottomRight" variant="borderless" />)}
                    <Button type="text" style={ViewStyle.profileButton()} onClick={() => setProfileOpen(true)}><Avatar size={20} src={headerAvatarSrc} icon={<UserOutlined />} style={ViewStyle.avatarBg(!!headerAvatarSrc)} /><span style={ViewStyle.headerUserName}>{user?.accountNo || user?.phone || user?.wkNo || PLACEHOLDER.UNKNOWN_USER}</span></Button>
                    <Dropdown menu={{ items: menuItems }} placement="bottomRight" trigger={['click']}><Button icon={<MoreOutlined />} style={ViewStyle.windowButton} /></Dropdown>
                    {windowButtons && (<><Button icon={<MinusOutlined />} style={ViewStyle.windowButton} onClick={() => void transport().boxControl?.('min')} /><Button icon={<BorderOutlined />} style={ViewStyle.windowButton} onClick={() => void transport().boxControl?.('max')} /></>)}
                    <Button icon={<CloseOutlined />} style={ViewStyle.windowButton} onClick={handleClose} />
                </Space>
            </Col>
        </Row>
    </Header>
        {user && (<UserInfoPlugin open={profileOpen} onClose={() => setProfileOpen(false)} user={user} onAvatarChange={onAvatarChange} />)}
        <UpgradeVersionPlugin open={upgradeOpen} onClose={() => setUpgradeOpen(false)} currentVersion={currentVersion} />
        {user && <UpPwdPlugin open={upPwdOpen} onClose={() => setUpUpPwdOpen(false)} user={user} onSuccess={onPasswordChanged ?? onLogout} />}</>);
}
