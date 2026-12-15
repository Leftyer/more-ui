/** styles.ts 全局视图样式集合 by:Leftyer dt:2024-08-06 */

import type { CSSProperties } from 'react';
import { COLOR, ELLIPSIS, TOKEN as C, WIDTH_240 } from './tokens.js';


/** 右键菜单项基础样式 by:Leftyer dt:2024-08-06 */
const contextMenuItemBase: CSSProperties = { padding: '6px 12px', cursor: 'pointer', fontSize: 13 };

/** 窗口按钮基础样式 by:Leftyer dt:2024-08-06 */
const windowButtonBase: CSSProperties = { height: 24, lineHeight: '24px', border: 'none', background: C.TRANSPARENT, padding: '0 8px', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.BLACK };

/** 头像底色 by:Leftyer dt:2024-08-06 */
const avatarBgBase = (hasAvatar: boolean): CSSProperties => ({ backgroundColor: hasAvatar ? C.BORDER_LIGHT : C.AVATAR_BLUE });

/** 描述标签样式 by:Leftyer dt:2024-08-06 */
const descLabelBase: CSSProperties = { width: 90, fontWeight: 500 };

/** 升级版本号样式 by:Leftyer dt:2024-08-06 */
const upgradeVersionValueBase: CSSProperties = { fontSize: 16, fontWeight: 600, color: C.TXT_MAIN };

/** 目录树节点基础样式 by:Leftyer dt:2026-12-15 */
const treeNodeBase: CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, padding: '6px 8px', borderRadius: 4, cursor: 'pointer', fontSize: 13, marginBottom: 2, transition: 'all 0.2s' };

/** 样式表中允许的条目 by:Leftyer dt:2024-08-06 */
type StyleEntry = CSSProperties | ((...args: never[]) => unknown) | { placement: 'right' };

/** 页面级样式集合 by:Leftyer dt:2024-08-06 */
export const ViewStyle = {
    bodyStyles: (body: CSSProperties) => ({ body }),

    /** ===================== 1. 登录页 ===================== by:Leftyer dt:2024-08-06 */
    loginPage: { width: '100%', height: '100%', display: 'flex' },
    loginShell: { width: '100%', height: '100%', display: 'flex', background: C.WHITE },
    loginLeft: { flex: '1.3 1 0', background: 'url(/login_bg.png) center / cover no-repeat', minWidth: 0, cursor: 'pointer' },
    loginRight: { flex: '1 1 0', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 20, paddingTop: 0, minWidth: 0 },
    loginWelcome: { textAlign: 'center', marginBottom: 30 },
    loginCard: { width: 400, boxShadow: 'none', background: C.TRANSPARENT },
    loginBody: { padding: 24 },
    captchaRow: { display: 'flex', alignItems: 'center', gap: 8 },
    captcha: { borderRadius: 6, cursor: 'pointer', border: '1px solid #e5e7eb', flexShrink: 0 },
    remember: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },

    /** ===================== 2. 主页骨架 ===================== by:Leftyer dt:2024-08-06 */
    homePage: { width: '100vw', height: '100vh', minWidth: 1024, minHeight: 768, overflow: 'hidden', display: 'flex', flexDirection: 'column' },
    homeBody: { flex: 1, minHeight: 0 },

    /** ===================== 3. 顶部栏 ===================== by:Leftyer dt:2024-08-06 */
    header: { background: C.WHITE, padding: 0, height: 24, lineHeight: '24px', position: 'sticky', top: 0, zIndex: 1000 },
    headerRow: { height: '100%', margin: 0 },
    headerCol: { display: 'flex', alignItems: 'center', height: 24 },
    headerSpace: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: 24 },
    logo: { height: 20, marginLeft: 5, display: 'flex', alignItems: 'center', cursor: 'pointer' },
    windowButton: windowButtonBase,
    version: { marginLeft: 8, fontSize: 11, color: C.TXT_SEC, fontWeight: 400 },
    orgSelect: { width: 120, marginRight: 8, fontSize: 12 },
    profileButton: (): CSSProperties => ({ ...windowButtonBase, gap: 4 }),
    headerUserName: { fontSize: 12, maxWidth: 80, ...ELLIPSIS },

    /** ===================== 4. 标签栏 ===================== by:Leftyer dt:2024-08-06 */
    tabLabel: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '0 4px', height: '100%', boxSizing: 'border-box' },
    tabIconColor: (color?: string): CSSProperties => (color ? { color } : {}),
    contextMenu: (x: number, y: number): CSSProperties => ({ position: 'fixed', top: y, left: x, background: C.WHITE, border: `1px solid ${C.BORDER_GRAY}`, borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.15)', zIndex: 9999, padding: '4px 0', minWidth: 120 }),
    contextMenuItem: contextMenuItemBase,
    contextMenuItemHover: { ...contextMenuItemBase, backgroundColor: C.HOVER_BG },

    /** ===================== 5. 工具布局 ===================== by:Leftyer dt:2024-08-06 */
    kitRoot: { width: '100%', height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' },
    kitHeader: { height: 32, backgroundColor: C.LIGHT_BLUE, flexShrink: 0, display: 'flex', alignItems: 'flex-end', borderBottom: '1px solid #dcdcdc' },
    kitIconBar: { width: 64, backgroundColor: C.LIGHT_BLUE, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 8, paddingBottom: 8, fontSize: 20, color: C.TXT_MAIN, flexShrink: 0, overflow: 'hidden' },
    kitTabWrap: { flex: 1, minWidth: 0, padding: '4px 8px 0 8px' },
    kitMenuBar: { width: 248, display: 'flex', fontSize: 13, color: C.TXT_MAIN, flexShrink: 0, height: '100%' },
    kitBody: { display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden' },
    kitBottomWrap: { display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 },
    kitContentScroll: { flex: 1, minHeight: 0, overflow: 'auto' },

    kitIconGroup: { display: 'flex', flexDirection: 'column', gap: 2, width: '100%', alignItems: 'center', flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', scrollbarWidth: 'none', msOverflowStyle: 'none', overscrollBehavior: 'contain' },
    kitBottomIcon: { width: '100%', flexShrink: 0, paddingTop: 2 },
    kitSider: { width: 200, minWidth: 200, maxWidth: 200, flex: '0 0 200px', backgroundColor: C.PALE_BLUE, flexShrink: 0, height: '100%', overflow: 'auto', overscrollBehavior: 'contain' },
    kitSiderWithWidth: (width?: number): CSSProperties => ({ ...ViewStyle.kitSider, width: width ?? ViewStyle.kitSider.width, overscrollBehavior: 'contain' }),
    kitTab: { width: '100%', margin: 0 },
    tabBarStyle: { margin: 0, height: '100%' },
    kitContentBase: { flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' },

    /** ===================== 6. 用户信息 ===================== by:Leftyer dt:2024-08-06 */
    userMeta: { fontSize: 12, color: '#888', marginLeft: 8 },
    avatarUploadBox: { position: 'relative', display: 'inline-block', cursor: 'pointer' },
    avatarHoverMask: { position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(0,0,0,0.45)', color: C.WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    cameraIcon: { fontSize: 14 },
    avatarBg: avatarBgBase,
    avatarBig: (hasSrc: boolean): CSSProperties => ({ ...avatarBgBase(hasSrc), border: hasSrc ? `3px solid ${C.SUCCESS}` : `3px solid ${C.BORDER}`, boxShadow: hasSrc ? '0 0 0 4px rgba(82,196,26,0.1)' : '0 2px 8px rgba(0,0,0,0.1)' }),
    avatarName: { fontSize: 14 },

    /** ===================== 7. 通用页 ===================== by:Leftyer dt:2024-08-06 */
    page: { display: 'flex', flexDirection: 'column', height: '100%', padding: 16, background: C.MAIN_BG, boxSizing: 'border-box' },
    toolbarCard: { borderRadius: 10, marginBottom: 16 },
    tableCard: { borderRadius: 10, flex: 1, overflow: 'auto' },
    toolbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
    searchInput: WIDTH_240,
    filterSelect: { width: 120 },
    dateRange: WIDTH_240,
    searchFormRow: { display: 'flex', gap: 8 },
    formItemInline: { marginBottom: 0 },
    formItemFlex: { flex: 1 },
    fullWidth: { width: '100%' },
    actionBtn: { padding: '0 4px', height: 22, fontSize: 13 },

    /** ===================== 8. 树 ===================== by:Leftyer dt:2024-08-06 */
    treeRow: { display: 'flex', alignItems: 'center' },
    treeNodeIcon: { marginRight: 8, color: C.BLUE },
    treeNodeTitle: { marginRight: 8 },
    expandWrap: { cursor: 'pointer', marginRight: 2, display: 'inline-flex', alignItems: 'center' },
    treeIcon: { color: C.BLUE, fontSize: 12 },
    iconBlue: { color: C.BLUE },
    tagCount: { marginLeft: 8, fontSize: 11 },
    tagCode: { fontSize: 10 },
    emptyBox: { textAlign: 'center', padding: 40, color: C.TXT_SEC },

    /** ===================== 9. 权限设置 ===================== by:Leftyer dt:2024-08-06 */
    permModalBody: { maxHeight: '70vh', overflow: 'auto' },
    permStatsBar: { marginBottom: 16, padding: '8px 12px', background: C.BG_SOFT, borderRadius: 4 },
    permPanel: { display: 'flex', gap: 16 },
    permTreeCol: { flex: 1 },
    permSideCol: { width: 280 },
    scopeRadio: { display: 'flex', alignItems: 'flex-start', padding: 8, border: `1px solid ${C.BORDER_LIGHT}`, borderRadius: 4, marginBottom: 8 },
    scopeRadioText: { display: 'flex', flexDirection: 'column', width: '100%' },
    scopeRadioLabel: { fontWeight: 500 },
    scopeRadioDesc: { fontSize: 12, color: C.TXT_SEC, marginTop: 2 },
    customDeptBox: { marginTop: 16 },
    dividerTight: { margin: '12px 0' },
    deptLabel: { marginBottom: 8, fontWeight: 500 },
    deptWarn: { marginTop: 8, fontSize: 12, color: C.ERROR },

    /** ===================== 10. 组织/角色 ===================== by:Leftyer dt:2024-08-06 */
    orgSearchBox: { marginBottom: 8 },
    orgEmpty: { padding: 16, textAlign: 'center', color: C.TXT_SEC },
    cardBodyFlush: { padding: 0 },
    roleCardBody: { height: 350, display: 'flex', flexDirection: 'column', padding: 12 },
    roleListBox: { flex: 1, overflow: 'auto' },
    roleCode: { fontSize: 12 },
    bindPreview: { marginTop: 12 },
    bindRow: { marginBottom: 4 },
    bindArrow: { margin: '0 6px' },

    /** ===================== 11. 头像弹窗 ===================== by:Leftyer dt:2024-08-06 */
    avatarModalBody: { padding: '16px 0' },
    avatarPreviewCol: { textAlign: 'center' },
    avatarPreviewBox: { position: 'relative', display: 'inline-block' },
    avatarUserBox: { marginTop: 12 },
    uploadZone: (hover: boolean): CSSProperties => ({ border: `2px dashed ${C.BORDER_GRAY}`, borderRadius: 8, padding: '32px 16px', textAlign: 'center', cursor: 'pointer', background: hover ? C.BG_SOFT : C.WHITE, transition: 'all 0.2s' }),
    uploadIcon: { fontSize: 32, color: COLOR.SILVER, marginBottom: 8 },
    uploadHint: { marginTop: 8 },
    uploadLink: { color: C.AVATAR_BLUE },

    /** ===================== 12. 日志/文案 ===================== by:Leftyer dt:2024-08-06 */
    logDescArea: { background: C.TRANSPARENT, padding: 0, resize: 'none' },
    boldText: { fontWeight: 'bold' },
    mediumText: { fontWeight: 500 },

    /** ===================== 13. 描述 ===================== by:Leftyer dt:2024-08-06 */
    descriptionStyles: () => ({ label: descLabelBase }),

    /** ===================== 14. 导出弹窗 ===================== by:Leftyer dt:2024-08-06 */
    exportCardGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 8, marginBottom: 16 },
    exportStepTitle: { marginBottom: 4 },
    exportStepTitleText: { fontSize: 13 },
    exportDownloadDesc: { fontSize: 11, color: C.TXT_SEC, marginLeft: 22 },
    exportFileNameCode: { fontSize: 11 },
    exportInfoAlert: { borderRadius: 6 },
    exportSuccessAlert: { borderRadius: 6, marginTop: 12 },
    exportSpinSpace: { width: '100%' },
    exportCard: (color: string, checked: boolean): CSSProperties => ({ border: `1px solid ${checked ? color : C.BORDER}`, borderRadius: 8, padding: '10px 8px', cursor: 'pointer', background: checked ? `${color}0d` : C.BG_SOFT, transition: 'all 0.2s', textAlign: 'center', boxShadow: checked ? `0 0 0 2px ${color}33` : 'none' }),
    exportIcon: { color: C.PRIMARY },
    formatIcon: (color: string): CSSProperties => ({ fontSize: 22, color }),
    formatLabel: { fontSize: 12, fontWeight: 600, marginTop: 4 },
    formatExt: { fontSize: 10, color: C.TXT_SEC, marginTop: 2 },
    dividerTop: { margin: '4px 0 12px' },
    dividerMid: { margin: '14px 0 10px' },
    tagMarginLeft: { marginLeft: 4 },
    tagStrong: { fontWeight: 600 },

    /** ===================== 15. 升级弹窗 ===================== by:Leftyer dt:2024-08-06 */
    upgradeModalBody: { padding: '24px 24px 20px' },
    upgradeCheckingBox: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 0' },
    upgradeCheckingText: { color: C.TXT_LIGHT, marginTop: 16 },
    upgradeResultBox: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 0 8px' },
    upgradeIcon: (hasUpdate: boolean): CSSProperties => ({ width: 64, height: 64, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, marginBottom: 16, background: hasUpdate ? 'linear-gradient(135deg, #fff1e6 0%, #ffe0c4 100%)' : 'linear-gradient(135deg, #e6f7e6 0%, #c4f0c4 100%)', color: hasUpdate ? C.WARNING : C.SUCCESS }),
    upgradeStatusText: (hasUpdate: boolean): CSSProperties => ({ fontSize: 14, fontWeight: 500, color: hasUpdate ? C.WARNING : C.SUCCESS, marginBottom: 4 }),

    /** 检查失败态 by:Leftyer dt:2024-08-06 */
    upgradeFailIcon: { width: 64, height: 64, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, marginBottom: 16, background: 'linear-gradient(135deg, #fff1f0 0%, #ffd6d6 100%)', color: C.ERROR } as CSSProperties,
    upgradeFailText: { fontSize: 14, fontWeight: 500, color: C.ERROR, marginBottom: 8 } as CSSProperties,
    upgradeFailReason: { fontSize: 12, color: C.TXT_SEC, textAlign: 'center', marginBottom: 16, wordBreak: 'break-all', padding: '0 8px' } as CSSProperties,
    upgradeVersionRow: { display: 'flex', alignItems: 'center', gap: 12, width: '100%', marginBottom: 16 },
    upgradeVersionCard: { flex: 1, padding: '10px 14px', borderRadius: 8, border: `1px solid ${C.BORDER}`, background: C.BG_SOFT, textAlign: 'center' },
    upgradeVersionLabel: { fontSize: 11, color: C.TXT_SEC, marginBottom: 4 },
    upgradeVersionValue: upgradeVersionValueBase,
    upgradeVersionValueColor: (hasUpdate: boolean): CSSProperties => ({ ...upgradeVersionValueBase, color: hasUpdate ? C.WARNING : C.TXT_MAIN }),
    upgradeArrow: { color: '#bbb', fontSize: 18 },
    upgradeHint: { fontSize: 12, color: C.TXT_SEC, marginBottom: 4 },
    upgradeBtnRow: { display: 'flex', gap: 8, width: '100%', marginTop: 8 },
    upgradeCloseBtn: { borderRadius: 6 },

    /** ===================== 16. 空页面提示 ===================== by:Leftyer dt:2024-08-06 */
    emptyPageTip: { padding: 24, textAlign: 'center', color: C.TXT_SEC },

    /** ===================== 17. 用户头像单元格 ===================== by:Leftyer dt:2024-08-06 */
    userAvatarCell: (canEdit: boolean): CSSProperties => ({ display: 'inline-block', cursor: canEdit ? 'pointer' : 'not-allowed', opacity: canEdit ? 1 : 0.5 }),

    /** ===================== 18. 活动栏 ===================== by:Leftyer dt:2024-08-06 */
    viewNavIcon: (active: boolean): CSSProperties => ({ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3, width: 46, height: 46, margin: '4px auto', borderRadius: 10, boxSizing: 'border-box', cursor: 'pointer', fontSize: 18, transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)', backgroundColor: active ? C.WHITE : C.TRANSPARENT, color: active ? C.PRIMARY : C.TXT_MAIN, boxShadow: active ? '0 4px 12px rgba(22, 119, 255, 0.15)' : 'none' }),
    viewNavLabel: { fontSize: 10, lineHeight: 1.1, maxWidth: 44, ...ELLIPSIS },
    viewNavGlyph: { fontSize: 18, lineHeight: 1 },
    viewSiderRoot: { padding: '8px 0' },
    viewMenu: { borderRight: 0, background: C.TRANSPARENT },

    /** ===================== 19. 工作台 ===================== by:Leftyer dt:2024-08-06 */
    dashboardHeroCard: { textAlign: 'center', marginBottom: 16 },
    dashboardTitle: { marginBottom: 8 },
    dashboardSubtitle: { fontSize: 15 },
    dashboardTagRow: { marginTop: 12 },
    cardFullHeight: { height: '100%' },
    dashboardModuleDesc: { marginTop: 4, marginBottom: 0 },
    dividerCompact: { margin: '8px 0' },
    /** 审批节点编辑行 by:Leftyer dt:2024-08-06 */
    approvalNodeRow: { display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 8 },
    /** 审批节点编辑列 by:Leftyer dt:2024-08-06 */
    approvalNodeCol: { flex: 1 },
    approvalNodeName: { flex: '1.1 1 0' },
    approvalNodeType: { flex: '0.8 1 0' },
    approvalNodeApprover: { flex: '1.5 1 0' },

    /** ===================== 20. 工具域（more-tool 等工具型子库共用） ===================== by:Leftyer dt:2024-08-06 */
    toolPage: { display: 'flex', flexDirection: 'column', gap: 12, height: '100%', padding: 16, background: C.MAIN_BG, boxSizing: 'border-box', overflow: 'auto' },
    toolHeaderRow: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
    toolHeaderDesc: { fontSize: 12, color: C.TXT_SEC },
    toolSearch: { width: 320, maxWidth: '50%', minWidth: 180 },
    toolSection: { fontSize: 13, fontWeight: 600, color: C.TXT_MAIN, display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 },
    toolSectionIcon: { color: C.PRIMARY, fontSize: 14 },
    toolGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 },
    toolCardStyle: (ready: boolean): CSSProperties => ({ display: 'flex', alignItems: 'flex-start', gap: 10, padding: 12, background: C.WHITE, border: `1px solid ${C.BORDER}`, borderRadius: 8, boxSizing: 'border-box', transition: 'all .2s', cursor: ready ? 'pointer' : 'not-allowed', opacity: ready ? 1 : 0.55 }),
    toolCardIcon: (color: string): CSSProperties => ({ width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color, background: `${color}14`, flexShrink: 0 }),
    toolCardBody: { flex: 1, minWidth: 0 },
    toolCardName: { fontSize: 13, fontWeight: 600, color: C.TXT_MAIN, ...ELLIPSIS },
    toolCardDesc: { fontSize: 11, color: C.TXT_SEC, marginTop: 2, ...ELLIPSIS },
    toolCardStar: (on: boolean): CSSProperties => ({ cursor: 'pointer', fontSize: 16, flexShrink: 0, color: on ? '#fadb14' : C.BORDER_GRAY }),
    toolCardTitleRow: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
    toolBadge: { margin: 0, fontSize: 10, lineHeight: '16px' },
    toolRow: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
    toolCol: { display: 'flex', flexDirection: 'column', gap: 8 },
    toolGridTwo: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'start' },
    toolInputMono: { fontFamily: 'monospace', fontSize: 13 },
    toolInputMonoMt: { fontFamily: 'monospace', fontSize: 13, marginTop: 8 },
    toolAreaMono: { fontFamily: 'monospace', fontSize: 13 },
    toolAreaMonoMt: { fontFamily: 'monospace', fontSize: 13, marginTop: 8 },
    toolMono: { fontFamily: 'monospace', wordBreak: 'break-all' },
    toolPrewrap: { margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all', fontFamily: 'monospace', fontSize: 12 },
    toolMuted: { fontSize: 12, color: C.TXT_SEC },
    toolMt8: { marginTop: 8 },
    toolMt12: { marginTop: 12 },
    toolCenterText: { textAlign: 'center' },
    toolFlex1: { flex: 1, minWidth: 280 },
    toolEmpty: { marginTop: 40 },
    toolStatGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12 },
    toolStatCard: { padding: 12, background: C.WHITE, border: `1px solid ${C.BORDER}`, borderRadius: 8, textAlign: 'center' },
    toolStatLabel: { fontSize: 11, color: C.TXT_SEC },
    toolStatValue: { fontSize: 16, fontWeight: 600, color: C.TXT_MAIN, marginTop: 2 },
    toolScrollBox: { maxHeight: 360, overflow: 'auto', padding: 12, background: C.BG_SOFT, borderRadius: 6, border: `1px solid ${C.BORDER_LIGHT}` },
    toolQrBox: { display: 'flex', justifyContent: 'center', padding: 16 },

    /** ===================== 配置页 / 设置页 / 角色权限补充件 ===================== by:Leftyer dt:2026-12-14 */
    configRoot: { display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, background: C.MAIN_BG, overflow: 'hidden' },
    configHeader: { padding: '0 16px', height: 36, background: C.WHITE, borderBottom: `1px solid ${C.BORDER_LIGHT}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 },
    configHeaderLeft: { display: 'flex', alignItems: 'center', gap: 8 },
    configHeaderRight: { display: 'flex', alignItems: 'center', gap: 24 },
    configHeaderText: { fontSize: 12 },
    configInner: { maxWidth: 1080, margin: '0 auto' },
    configBody: { padding: '24px', flex: 1, overflowY: 'auto' },
    configForm: (loading: boolean): CSSProperties => ({ display: loading ? 'none' : 'block' }),
    configLoading: { padding: 100, textAlign: 'center' },
    settingSiderRoot: { padding: '8px 0' },
    settingMenu: { borderRight: 0, background: C.TRANSPARENT },
    navIcon: (active: boolean): CSSProperties => ({ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, width: 48, height: 48, margin: '6px auto', borderRadius: 10, boxSizing: 'border-box', cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)', backgroundColor: active ? C.WHITE : C.TRANSPARENT, color: active ? C.PRIMARY : C.TXT_MAIN, fontWeight: active ? 800 : 'normal', boxShadow: active ? '0 4px 12px rgba(22, 119, 255, 0.15)' : 'none', border: active ? '1px solid rgba(22, 119, 255, 0.1)' : '1px solid transparent' }),
    roleCard: { marginBottom: 16, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', border: '1px solid #f0f0f0' },
    roleCardHeader: { display: 'flex', alignItems: 'center', marginBottom: 12 },
    roleCardBodyPadding: { padding: '16px 20px' },
    roleCardItem: { marginBottom: 0 },
    iconBox: { display: 'flex', padding: 12, alignItems: 'center', justifyContent: 'center' },
    iconLabel: { fontSize: 11, lineHeight: 1.2, textAlign: 'center', whiteSpace: 'nowrap', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: 500 },
    descLabel: descLabelBase,
    marginTop12: { marginTop: 12 },
    marginZero: { margin: 0 },
    progressMargin: { marginBottom: 16 },
    /** 目录树容器：撑满侧栏并可纵向滚动 by:Leftyer dt:2026-12-15 */
    tree: { width: '100%', height: '100%', padding: '12px 8px', overflowY: 'auto', boxSizing: 'border-box' },
    /** 目录树子级缩进 by:Leftyer dt:2026-12-15 */
    treeChild: { paddingLeft: 20 },
    /** 目录树节点：选中项浅蓝底加粗 by:Leftyer dt:2026-12-15 */
    treeNode: (selected: boolean): CSSProperties => ({ ...treeNodeBase, backgroundColor: selected ? C.LIGHT_BLUE : C.TRANSPARENT, color: selected ? C.BLACK : C.TXT_MAIN, fontWeight: selected ? 'bold' : 'normal' }),
    /** 树节点图标着色 by:Leftyer dt:2026-12-15 */
    nodeIcon: (color: string): CSSProperties => ({ color }),
    /** 工程树节点：按层级缩进，不叠加选中态 by:Leftyer dt:2026-12-15 */
    projectNode: (padLeft: number): CSSProperties => ({ ...treeNodeBase, paddingLeft: padLeft }),
    /** 树内联重命名输入框 by:Leftyer dt:2026-12-15 */
    inlineRenameInput: { flex: 1, minWidth: 40 },
    /** 树内联新建行 by:Leftyer dt:2026-12-15 */
    inlineCreateRow: (padLeft: number): CSSProperties => ({ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 8px', paddingLeft: padLeft + 20 }),
    /** 树内联新建名称输入框 by:Leftyer dt:2026-12-15 */
    inlineCreateInput: { flex: 1, minWidth: 80 },
    /** 树内联新建模板下拉 by:Leftyer dt:2026-12-15 */
    inlineTemplateSelect: { width: 140, flexShrink: 0 },
    /** 内容区占位：撑满并居中 by:Leftyer dt:2026-12-15 */
    placeholder: { height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    tooltipRight: { placement: 'right' as const }
} satisfies Record<string, StyleEntry>;

/** 右侧 Tooltip 定位参数 by:Leftyer dt:2024-08-06 */
export const TOOLTIP_RIGHT = { placement: 'right' as const };

