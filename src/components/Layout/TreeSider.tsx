/** TreeSider.tsx 树形侧栏：分类树与工程树通用渲染 by:Leftyer dt:2026-12-15 */

import { useState, type MouseEvent } from 'react';
import { Input, Select } from 'antd';
import { AppstoreOutlined, BorderOutlined, CloudServerOutlined, DatabaseOutlined, FileOutlined, FolderOpenOutlined, FolderOutlined, MinusSquareTwoTone, PlusSquareTwoTone, RadarChartOutlined, ShareAltOutlined, TableOutlined, TeamOutlined } from '@ant-design/icons';
import * as Icons from '@ant-design/icons';
import { ViewStyle } from '../../styles.js';
import { TOKEN as C } from '../../tokens.js';
import { resolveIcon } from '../../util.js';

/** 分类节点最小契约：门户与十库的分类结构都是它的超集 by:Leftyer dt:2026-12-15 */
export interface TreeSiderCategory { id?: string; title?: string; parentId?: string; sortOrder?: number; tag?: string; icon?: string; isShared?: boolean; isTeamShared?: boolean; }

/** 工程树节点 by:Leftyer dt:2026-12-15 */
export interface ProjectItem { key: string; label: string; path: string; isDir?: boolean; kind?: string; tag?: string; children?: ProjectItem[]; }

/** 工程树根文件 by:Leftyer dt:2026-12-15 */
export interface ProjectFile { key: string; label: string; path: string; projects?: ProjectItem[]; }

/** 内联新建状态 by:Leftyer dt:2026-12-15 */
export interface TreeSiderInlineCreate { parentKey: string; mode: 'folder' | 'diagram' | 'figure'; value: string; templateId: string; templates: { id: string; name: string }[]; }

/** 内联重命名状态 by:Leftyer dt:2026-12-15 */
export interface TreeSiderInlineRename { targetKey: string; value: string; }

/** 侧栏属性 by:Leftyer dt:2026-12-15 */
export interface TreeSiderProps {
    /** 当前激活菜单 tag by:Leftyer dt:2026-12-15 */
    activeMenu: string;
    /** 分类树数据 by:Leftyer dt:2026-12-15 */
    treeData?: TreeSiderCategory[];
    /** 工程树根文件 by:Leftyer dt:2026-12-15 */
    projectFiles?: ProjectFile[];
    /** 分类节点改用后端下发图标 by:Leftyer dt:2026-12-15 */
    useDbIcon?: boolean;
    onSelectTag?: (tag: string, title: string) => void;
    onOpenTab?: (tag: string, title: string) => void;
    onSelectProject?: (file: ProjectFile) => void;
    onProjectContextMenu?: (project: ProjectItem, e: MouseEvent) => void;
    onSolutionContextMenu?: (file: ProjectFile, e: MouseEvent) => void;
    onProjectOpen?: (project: ProjectItem) => void;
    onProjectOpenData?: (project: ProjectItem) => void;
    expandedKeys?: string[];
    onExpandChange?: (keys: string[]) => void;
    inlineCreate?: TreeSiderInlineCreate | null;
    onInlineValueChange?: (value: string) => void;
    onInlineTemplateChange?: (templateId: string) => void;
    onInlineConfirm?: () => void;
    onInlineCancel?: () => void;
    inlineRename?: TreeSiderInlineRename | null;
    onRenameValueChange?: (value: string) => void;
    onRenameConfirm?: () => void;
    onRenameCancel?: () => void;
    onSiderContextMenu?: (e: MouseEvent) => void;
}

/** 树节点渲染结构 by:Leftyer dt:2026-12-15 */
interface TreeNode { key: string; label: string; iconName?: string; tag?: string; isShared?: boolean; isTeamShared?: boolean; children?: TreeNode[]; }

/** 图标配色：文件夹、文件、数据库、图元、数据各自固定色 by:Leftyer dt:2026-12-15 */
const ICON_COLOR = { folderOpen: C.PRIMARY, folderClose: '#722ed1', file: '#d46b08', dbIcon: C.PRIMARY, pel: C.PRIMARY, dt: C.SUCCESS, data: C.PRIMARY };

/** 树形侧栏主组件 by:Leftyer dt:2026-12-15 */
export default function TreeSider({ activeMenu, treeData = [], projectFiles = [], useDbIcon = false, onSelectTag, onOpenTab, onSelectProject, onProjectContextMenu, onSolutionContextMenu, onProjectOpen, onProjectOpenData, expandedKeys = [], onExpandChange, inlineCreate, onInlineValueChange, onInlineTemplateChange, onInlineConfirm, onInlineCancel, inlineRename, onRenameValueChange, onRenameConfirm, onRenameCancel, onSiderContextMenu }: TreeSiderProps) {
    /** 当前选中节点 key by:Leftyer dt:2026-12-15 */
    const [selectedKey, setSelectedKey] = useState<string>('');

    /** 展开与收起切换 by:Leftyer dt:2026-12-15 */
    const toggleExpand = (key: string) => onExpandChange?.(expandedKeys.includes(key) ? expandedKeys.filter(k => k !== key) : [...expandedKeys, key]);

    /** 按 parentId 递归构建分类树 by:Leftyer dt:2026-12-15 */
    const buildTree = (parentId: string): TreeNode[] => treeData.filter(item => item.parentId === parentId).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)).map(item => ({ key: item.id ?? '', label: item.title ?? '', iconName: useDbIcon ? item.icon : undefined, tag: item.tag ?? '', isShared: !!item.isShared, isTeamShared: !!item.isTeamShared, children: buildTree(item.id ?? '') }));

    /** 根节点父级：取不在集合内的 parentId by:Leftyer dt:2026-12-15 */
    const allIds = new Set(treeData.map(d => d.id));
    const rootParentId = treeData.find(d => !allIds.has(d.parentId))?.parentId ?? activeMenu ?? '';
    const rootNodes = buildTree(rootParentId);

    /** 分类树节点图标 by:Leftyer dt:2026-12-15 */
    const nodeIconOf = (node: TreeNode, isExpanded: boolean, hasChildren: boolean) => {
        if (node.isTeamShared) return <TeamOutlined style={ViewStyle.nodeIcon(ICON_COLOR.file)} />;
        if (node.isShared) return <ShareAltOutlined style={ViewStyle.nodeIcon(ICON_COLOR.file)} />;
        if (useDbIcon && node.iconName) return resolveIcon(Icons, node.iconName, { color: ICON_COLOR.dbIcon });
        if (!hasChildren) return <FileOutlined style={ViewStyle.nodeIcon(ICON_COLOR.file)} />;
        return isExpanded ? <FolderOpenOutlined style={ViewStyle.nodeIcon(ICON_COLOR.folderOpen)} /> : <FolderOutlined style={ViewStyle.nodeIcon(ICON_COLOR.folderClose)} />;
    };

    /** 工程树节点图标 by:Leftyer dt:2026-12-15 */
    const projectIconOf = (project: ProjectItem, depth: number) => {
        const isFolder = !!project.isDir;
        if (isFolder && project.label === '图件管理') return <RadarChartOutlined style={ViewStyle.nodeIcon(ICON_COLOR.folderClose)} />;
        if (isFolder && project.label === '数据管理') return <TableOutlined style={ViewStyle.nodeIcon(ICON_COLOR.folderClose)} />;
        if (project.kind === 'data') return <AppstoreOutlined style={ViewStyle.nodeIcon(ICON_COLOR.data)} />;
        if (depth === 0 && !isFolder) return <DatabaseOutlined style={ViewStyle.nodeIcon(ICON_COLOR.dbIcon)} />;
        if (isFolder) return <FolderOutlined style={ViewStyle.nodeIcon(ICON_COLOR.folderClose)} />;
        if (project.kind === 'pel') return <BorderOutlined style={ViewStyle.nodeIcon(ICON_COLOR.pel)} />;
        if (project.kind === 'dt') return <DatabaseOutlined style={ViewStyle.nodeIcon(ICON_COLOR.dt)} />;
        return <FileOutlined style={ViewStyle.nodeIcon(ICON_COLOR.file)} />;
    };

    /** 渲染分类节点：有子级先展开，有 tag 才开页签 by:Leftyer dt:2026-12-15 */
    const renderTreeNode = (node: TreeNode) => {
        const isExpanded = expandedKeys.includes(node.key);
        const isSelected = selectedKey === node.key;
        const hasChildren = !!node.children?.length;
        return (<div key={node.key}>
            <div style={ViewStyle.treeNode(isSelected)} onClick={() => { if (hasChildren) toggleExpand(node.key); setSelectedKey(node.key); if (node.tag) { onOpenTab ? onOpenTab(node.tag, node.label) : onSelectTag?.(node.tag, node.label); } }}
                onMouseEnter={event => { if (!isSelected) event.currentTarget.style.backgroundColor = C.HOVER_BG; }}
                onMouseLeave={event => { if (!isSelected) event.currentTarget.style.backgroundColor = C.TRANSPARENT; }}>
                {hasChildren && (isExpanded ? <MinusSquareTwoTone /> : <PlusSquareTwoTone />)}{nodeIconOf(node, isExpanded, hasChildren)}
                <span>{node.label}</span>
            </div>
            {hasChildren && isExpanded && <div style={ViewStyle.treeChild}>{node.children!.map(renderTreeNode)}</div>}
        </div>);
    };

    /** 渲染工程节点：支持内联重命名与内联新建 by:Leftyer dt:2026-12-15 */
    const renderProjectNode = (project: ProjectItem, depth: number) => {
        const isExpanded = expandedKeys.includes(project.key);
        const hasChildren = !!project.children?.length;
        const isFolder = !!project.isDir;
        const isDfd = project.kind === 'dfd';
        const isData = project.kind === 'data';
        const padLeft = 28 + depth * 16;
        return (<div key={project.key}>
            <div style={ViewStyle.projectNode(padLeft)} onContextMenu={e => { e.preventDefault(); e.stopPropagation(); onProjectContextMenu?.(project, e); }}
                onClick={() => { if (hasChildren) toggleExpand(project.key); else if (isData) onProjectOpenData?.(project); else if (!isFolder && (isDfd || !project.kind || project.kind === 'file')) onProjectOpen?.(project); }}
                onDoubleClick={() => { if (isData) onProjectOpenData?.(project); else if (isFolder) onProjectOpen?.(project); }}>
                {hasChildren && (isExpanded ? <MinusSquareTwoTone /> : <PlusSquareTwoTone />)}
                {projectIconOf(project, depth)}
                {inlineRename?.targetKey === project.key
                    ? <Input size="small" autoFocus style={ViewStyle.inlineRenameInput} value={inlineRename.value} onChange={e => onRenameValueChange?.(e.target.value)} onPressEnter={() => onRenameConfirm?.()} onBlur={() => (inlineRename.value.trim() ? onRenameConfirm?.() : onRenameCancel?.())} onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); onRenameCancel?.(); } }} onClick={e => e.stopPropagation()} onDoubleClick={e => e.stopPropagation()} />
                    : <span>{project.label}</span>}
            </div>
            {inlineCreate?.parentKey === project.key && (<div style={ViewStyle.inlineCreateRow(padLeft)}>
                {inlineCreate.mode === 'folder' ? <FolderOutlined style={ViewStyle.nodeIcon(ICON_COLOR.folderClose)} /> : <FileOutlined style={ViewStyle.nodeIcon(ICON_COLOR.file)} />}
                {inlineCreate.mode === 'diagram' && (<Select size="small" style={ViewStyle.inlineTemplateSelect} placeholder="图件模板" value={inlineCreate.templateId || undefined} onChange={onInlineTemplateChange} options={inlineCreate.templates.map(t => ({ label: t.name, value: t.id }))} />)}
                <Input size="small" autoFocus style={ViewStyle.inlineCreateInput} placeholder={inlineCreate.mode === 'folder' ? '请输入文件夹名称' : (inlineCreate.mode === 'figure' ? '请输入图件名称（留空自动 001）' : '请输入图件名称')} value={inlineCreate.value} onChange={e => onInlineValueChange?.(e.target.value)} onPressEnter={() => onInlineConfirm?.()}
                    onBlur={() => { if (inlineCreate.mode === 'folder') { inlineCreate.value.trim() ? onInlineConfirm?.() : onInlineCancel?.(); } else if (inlineCreate.mode === 'figure') { onInlineConfirm?.(); } }}
                    onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); onInlineCancel?.(); } }} />
            </div>)}
            {hasChildren && isExpanded && project.children!.map(child => renderProjectNode(child, depth + 1))}
        </div>);
    };

    /** 工程树根文件转节点 by:Leftyer dt:2026-12-15 */
    const projectNodes: TreeNode[] = projectFiles.map(file => ({ key: file.key, label: file.label, tag: file.path, children: file.projects }));
    if (rootNodes.length === 0 && projectNodes.length === 0 && !onSiderContextMenu) return null;

    /** 空白处右键：仅事件直接落在容器上时触发，避免与节点右键冲突 by:Leftyer dt:2026-12-15 */
    const handleBlankContextMenu = (e: MouseEvent) => { if (e.target === e.currentTarget) { e.preventDefault(); onSiderContextMenu?.(e); } };

    return (<div style={ViewStyle.tree} onContextMenu={onSiderContextMenu ? handleBlankContextMenu : undefined}>
        {rootNodes.map(renderTreeNode)}
        {projectNodes.map(node => {
            const file = projectFiles.find(item => item.key === node.key);
            const isExpanded = expandedKeys.includes(node.key);
            const projects = file?.projects ?? [];
            return (<div key={node.key}>
                <div style={ViewStyle.treeNode(false)} onClick={() => { if (projects.length) toggleExpand(node.key); if (file) onSelectProject?.(file); }} onContextMenu={e => { e.preventDefault(); e.stopPropagation(); if (file) onSolutionContextMenu?.(file, e); }}>
                    {projects.length > 0 && (isExpanded ? <MinusSquareTwoTone /> : <PlusSquareTwoTone />)}
                    <CloudServerOutlined style={ViewStyle.nodeIcon(ICON_COLOR.file)} />
                    <span>{node.label}</span>
                </div>
                {isExpanded && projects.map(project => renderProjectNode(project, 0))}
            </div>);
        })}
    </div>);
}