/** LoginView.tsx 登录页同源实现 by:Leftyer dt:2026-12-15 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AutoComplete, Button, Card, Checkbox, Form, Input, Typography, message } from 'antd';
import { LockOutlined, SafetyCertificateOutlined, UserOutlined } from '@ant-design/icons';
import CaptchaPlugin, { type CaptchaHandle } from '../../components/CaptchaPlugin.js';
import { ViewStyle } from '../../styles.js';
import { errMsg } from '../../notify.js';
import { createListStore, focusFirst, jsonStorage } from '../../pageUtil.js';
import { useGlobalTab } from '../../store/globalState.js';

/** 登录请求结果，code=1 为成功；失败时 message 直接展示给用户 by:Leftyer dt:2026-12-15 */
export interface LoginResult { code: number; message?: string; roles?: string[]; }

/** 登录页注入契约：窗口与接口由宿主提供，避免 UI 包依赖各库 bindings by:Leftyer dt:2026-12-15 */
export interface LoginViewProps {
    /** 登录页窗口标题 by:Leftyer dt:2026-12-15 */
    boxTitle: string;
    /** 登录成功后主窗口标题 by:Leftyer dt:2026-12-15 */
    appTitle: string;
    /** 登录页窗口尺寸 by:Leftyer dt:2026-12-15 */
    boxSize?: [number, number];
    /** 主窗口尺寸 by:Leftyer dt:2026-12-15 */
    appSize?: [number, number];
    /** 记住密码的存储键，各库沿用自有键名以免丢历史数据 by:Leftyer dt:2026-12-15 */
    rememberKey: string;
    /** 账号下拉列表的存储键 by:Leftyer dt:2026-12-15 */
    accountKey: string;
    /** 连续失败达到该次数后启用验证码 by:Leftyer dt:2026-12-15 */
    captchaThreshold?: number;
    /** 账号下拉最多保留条数 by:Leftyer dt:2026-12-15 */
    accountMax?: number;
    /** 提交登录，account 可能是账号/手机号/工号 by:Leftyer dt:2026-12-15 */
    onLogin: (account: string, password: string) => Promise<LoginResult>;
    /** 登录成功后的跳转，role 为空时宿主应留在登录页 by:Leftyer dt:2026-12-15 */
    onSuccess: (roles: string[]) => void;
    /** 写窗口标题 by:Leftyer dt:2026-12-15 */
    setWindowTitle: (title: string) => Promise<unknown>;
    /** 写窗口尺寸 by:Leftyer dt:2026-12-15 */
    setWindowSize: (width: number, height: number) => Promise<unknown>;
}

/** 本地存储的账号记录（持久化层），字段与 accountStore 一一对应 by:Leftyer dt:2026-12-15 */
interface AccountRecord { username: string; password: string; }

/** 账号下拉项（UI 层），value 为账号，pwd 为 base64 编码的密码 by:Leftyer dt:2026-12-15 */
interface AccountOption { value: string; pwd: string; }

/** 登录页默认窗口尺寸：登录时窄窗口，进入主界面后放大 by:Leftyer dt:2026-12-15 */
const DEFAULT_BOX_SIZE: [number, number] = [800, 500];
const DEFAULT_APP_SIZE: [number, number] = [1280, 800];

/** 登录页 by:Leftyer dt:2026-12-15 */
export default function LoginView({ boxTitle, appTitle, boxSize = DEFAULT_BOX_SIZE, appSize = DEFAULT_APP_SIZE, rememberKey, accountKey, captchaThreshold = 3, accountMax = 3, onLogin, onSuccess, setWindowTitle, setWindowSize }: LoginViewProps): ReactNode {
    /** 提交中，用于禁用按钮与防重复回车 by:Leftyer dt:2026-12-15 */
    const [loading, setLoading] = useState(false);
    /** 记住密码 by:Leftyer dt:2026-12-15 */
    const [remember, setRemember] = useState(false);
    /** 是否显示验证码 by:Leftyer dt:2026-12-15 */
    const [needCaptcha, setNeedCaptcha] = useState(false);
    /** 账号下拉选项（由 AccountRecord[] 映射而来） by:Leftyer dt:2026-12-15 */
    const [accountOpts, setAccountOpts] = useState<AccountOption[]>([]);
    /** 登录表单实例 by:Leftyer dt:2026-12-15 */
    const [form] = Form.useForm();
    /** 验证码组件句柄，用于校验与刷新 by:Leftyer dt:2026-12-15 */
    const captchaRef = useRef<CaptchaHandle>(null);
    /** 连续登录失败次数，达到阈值后开启验证码 by:Leftyer dt:2026-12-15 */
    const failCountRef = useRef(0);
    /** 账号列表存储，按账号去重并限制条数；键不变则实例稳定，避免每次渲染重建 by:Leftyer dt:2026-12-15 */
    const accountStore = useMemo(() => createListStore<AccountRecord>(accountKey), [accountKey]);
    /** 关闭全部页签，登录成功回首页前清空上一个会话的痕迹 by:Leftyer dt:2026-12-15 */
    const { closeAllTabs } = useGlobalTab();
    const { Title } = Typography;

    /** 页面初始化：设置标题与尺寸、回填记住的账号、加载账号下拉、聚焦输入框 by:Leftyer dt:2026-12-15 */
    useEffect(() => {
        void setWindowTitle(boxTitle);
        void setWindowSize(boxSize[0], boxSize[1]);
        const remembered = jsonStorage.get<AccountRecord | null>(rememberKey, null);
        if (remembered?.username) { form.setFieldsValue({ username: remembered.username, password: remembered.password ? atob(remembered.password) : '' }); setRemember(true); }
        setAccountOpts(accountStore.read().map(item => ({ value: item.username, pwd: item.password })));
        focusFirst('input[autocomplete="username"]');
    }, [accountStore, appSize, boxSize, boxTitle, form, rememberKey, setWindowSize, setWindowTitle]);

    /** 登录失败累计：达阈值后开启验证码，避免脚本连续试密码 by:Leftyer dt:2026-12-15 */
    const markFail = () => {
        if (++failCountRef.current >= captchaThreshold) { setNeedCaptcha(true); requestAnimationFrame(() => captchaRef.current?.refresh()); }
    };

    /** 表单提交：先校验证码，再走宿主登录，成功则落认证态并跳转 by:Leftyer dt:2026-12-15 */
    const onFinish = async (values: { username: string; password: string; captcha?: string }) => {
        if (needCaptcha && !captchaRef.current?.verify(values.captcha ?? '')) { message.error('验证码错误'); captchaRef.current?.refresh(); return; }
        setLoading(true);
        try {
            const result = await onLogin(values.username, values.password);
            if (result.code !== 1) { message.error(result.message ?? '登录失败'); markFail(); return; }
            void setWindowTitle(appTitle);
            void setWindowSize(appSize[0], appSize[1]);
            if (remember) {
                const pwd = btoa(values.password);
                jsonStorage.set(rememberKey, { username: values.username, password: pwd });
                accountStore.unshift({ username: values.username, password: pwd }, { uniqueBy: 'username', max: accountMax });
            } else jsonStorage.remove(rememberKey);
            failCountRef.current = 0;
            setNeedCaptcha(false);
            closeAllTabs();
            onSuccess(result.roles ?? []);
        } catch (error) {
            message.error(errMsg(error) || '登录请求异常，请重试');
            markFail();
        } finally { setLoading(false); }
    };

    return (<div style={ViewStyle.loginPage}>
        <div style={ViewStyle.loginShell}>
            <div style={ViewStyle.loginLeft} onClick={() => focusFirst('input[autocomplete="username"]')} />
            <div style={ViewStyle.loginRight}>
                <Card variant="borderless" style={ViewStyle.loginCard} styles={ViewStyle.bodyStyles(ViewStyle.loginBody)}>
                    <div style={ViewStyle.loginWelcome}><Title level={3}>欢迎使用</Title></div>
                    <Form className="no-drag" form={form} layout="vertical" onFinish={onFinish} onKeyDown={e => e.key === 'Enter' && !loading && form.submit()}>
                        <Form.Item label="账号" name="username" rules={[{ required: true, message: '请输入账号' }]}>
                            <AutoComplete<string, AccountOption> options={accountOpts} onSelect={(_, option) => { form.setFieldValue('password', option.pwd ? atob(option.pwd) : ''); setRemember(true); }}><Input prefix={<UserOutlined />} placeholder="用户名/手机号/工号" size="large" autoComplete="username" /></AutoComplete>
                        </Form.Item>
                        <Form.Item label="密码" name="password" rules={[{ required: true, message: '请输入密码' }]}><Input.Password prefix={<LockOutlined />} placeholder="密码" size="large" autoComplete="current-password" /></Form.Item>
                        {needCaptcha && (<Form.Item label="验证码" name="captcha" rules={[{ required: true, message: '请输入验证码' }]}><div style={ViewStyle.captchaRow}><Input prefix={<SafetyCertificateOutlined />} placeholder="请输入验证码" size="large" maxLength={4} style={ViewStyle.formItemFlex} /><CaptchaPlugin ref={captchaRef} /></div></Form.Item>)}
                        <Form.Item><div style={ViewStyle.remember}><Checkbox checked={remember} onChange={e => setRemember(e.target.checked)}>记住密码</Checkbox></div></Form.Item>
                        <Form.Item><Button type="primary" htmlType="submit" block size="large" loading={loading}>登录</Button></Form.Item>
                    </Form>
                </Card>
            </div>
        </div>
    </div>);
}

/** 判断账号形态，宿主构造登录查询时复用，避免各库正则漂移 by:Leftyer dt:2026-12-15 */
export const loginAccountKind = (account: string): 'phone' | 'wkNo' | 'accountNo' => {
    if (/^1[3-9]\d{9}$/.test(account)) return 'phone';
    if (/^N\d{4}$/.test(account)) return 'wkNo';
    return 'accountNo';
};
