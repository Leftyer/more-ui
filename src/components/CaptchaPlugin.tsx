/** CaptchaPlugin.tsx 登录验证码 by:Leftyer dt:2024-08-06 */

import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react';
import { captchaUtil } from '../util.js';
import { ViewStyle } from '../styles.js';

/** 验证码组件对外能力 by:Leftyer dt:2024-08-06 */
export interface CaptchaHandle { verify(text: string): boolean; refresh(): void; }

/** 主组件 by:Leftyer dt:2024-08-06 */
export default function CaptchaPlugin({ ref }: { ref?: Ref<CaptchaHandle> }): ReactNode {
    /** 当前验证码答案 by:Leftyer dt:2024-08-06 */
    const [text, setText] = useState('');

    /** 画布引用 by:Leftyer dt:2024-08-06 */
    const canvasRef = useRef<HTMLCanvasElement>(null);

    /** 生成新答案并重绘图形 by:Leftyer dt:2024-08-06 */
    const redraw = (value: string) => { setText(value); captchaUtil.draw(canvasRef.current, value); };

    /** 挂载即出图 by:Leftyer dt:2024-08-06 */
    useEffect(() => { redraw(captchaUtil.genText()); }, []);

    useImperativeHandle(ref, () => ({ verify: (input: string) => input.trim().toUpperCase() === text, refresh: () => redraw(captchaUtil.genText()) }));

    return (<canvas ref={canvasRef} width={96} height={40} onClick={() => redraw(captchaUtil.genText())} title="点击刷新验证码" style={ViewStyle.captcha} />);
}
