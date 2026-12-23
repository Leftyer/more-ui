<div align="center">

# @leftyer/ui

**more 系列前端共享 UI 与页面基座**

*通知、页面脚手架与样式令牌的单一真源；各宿主统一从公共 registry 安装 `latest`。*

<br>

![react](https://img.shields.io/badge/React-19-61dafb)
![antd](https://img.shields.io/badge/Ant%20Design-6-1677ff)
![npm](https://img.shields.io/badge/npm-@leftyer%2Fui-cb3837)

</div>

---

## 1. 定位

`@leftyer/ui` 是每个 more 宿主都依赖的前端基座：通知助手、页面脚手架，以及让各端窗口长得一致的样式令牌（`ViewStyle`）。凡 `frontend/package.json` 声明 `@leftyer/ui` 的仓即消费者（当前 14 个），名单由 `check-sync` 从磁盘推导，不再手写。

一句话：**more-ui — 前端基座 — 长眉罗汉（Abheda）：长眉垂目，一笔一画都不马虎。**

## 2. 内容

| 出口 | 用途 |
| --- | --- |
| `notify` | `errMsg`、`failToast`、`toastCode`、`isFormValidateError`，统一异常与 code 提示 |
| `page` | `usePage`、`DetailFooter`、`EditFooter`、`useCrudActions`，分页列表与弹窗基座 |
| `ViewStyle` | 布局、间距、颜色与字号令牌 |

## 3. 用法

```json
{
  "dependencies": {
    "@leftyer/ui": "latest"
  }
}
```

宿主始终从公共 registry 取最新发布版本，不使用本地 tarball。

## 4. 发版

1. 修改 `package.json` 的 `version`
2. 提交并推送 `master`
3. 打 tag 并推送：`git tag -a vX.Y.Z -m "..."`，再 `git push origin vX.Y.Z`

`v*` tag 触发 `.github/workflows/publish.yml`，由 GitHub Actions 通过 OIDC 可信发布直接发到 npm，附 Sigstore provenance：全程不需要 token，也不需要 `npm pack` 后往各端 `vendor/` 拷。

`tools/check-sync.ps1` 第 `[4c]` 组逐个校验消费仓：`@leftyer/ui` 必须声明为 `latest`，且 lock 版本与本包 `version` 同版。

## 5. 发布顺序

跨仓依赖只能按此顺序发版，跳步会导致 `go.sum` 校验失败或前端装到旧包。

1. `more-kit` 打 tag：主模块 `vX.Y.Z`，子模块 `shell/vX.Y.Z`、`http/vX.Y.Z`。
2. `more-api` 打 tag `vX.Y.Z`。
3. `more-web` 执行 `go get github.com/Leftyer/more-api@vX.Y.Z` → `go mod tidy` → 推送。
4. `more-ui` 执行 `npm version X.Y.Z` → 推 tag，Actions 发布到 npm。
5. `more-empty` / `more-daily` 升级 `more-kit` 与 `more-kit/shell`，再 `npm i @leftyer/ui@latest`。

本地总闸：`pwsh -File more-kit\tools\check-sync.ps1`。

## 6. 约定

- 注释只用 `/** */`；`//` 仅限 `/// <reference />`
- 样式不硬编码：颜色、间距、字号一律走 `ViewStyle` / `TOKEN`
- 不用 Ant Design 废弃属性；宿主组件不写内联样式
- 代码紧凑：单语句 `if` 省 `{}`，lambda 不换行，无需等待的 Promise 加 `void`

## 7. 开发速查

- `src/index.ts` 是唯一出口，新增对外组件必须在此导出；只被内部组件组装的子件不进出口
- `transport.ts` 只做注入式配置，禁止探测宿主全局（Wails / Tauri 一律由宿主注入）
- 页面下沉口径：各宿主同名文件内容完全一致才搬进本库，差异留宿主
- 宿主声明 `latest`；重装宿主依赖才真正拿到新版本
- `peerDependencies` 全 `latest`（禁止锁区间）；`devDependencies` 固定到具体版本，以 `package-lock.json` 为准
- `typescript` 钉在 `6.0.3`：7.x 是大版本，`tsc` 行为未验证，升级须单独一轮跑 `npm run build` 全绿后再放开
- 仓库里不留 tgz，`pack:local` 产物验证完即删
- 发版只走 `v*` tag + `.github/workflows/publish.yml` 的 OIDC 发布，不再手工 `npm publish`

## 命名与发布

| 项 | 值 |
| --- | --- |
| 包名 | `@leftyer/ui`（`package.json`） |
| 产物 | `dist\`（`npm run build` 由 tsc 产出） |

```bash
npm ci                     # 安装依赖
npm run lint               # eslint --max-warnings 0
npm run build              # tsc 产出 dist\
npm run pack:local         # 本地 npm pack 验包

git tag -a vX.Y.Z -m "Release vX.Y.Z"   # 推 v* tag 触发 GitHub Actions 的 OIDC 可信发布
git push origin vX.Y.Z                  # 推送标签：origin 同时打 GitHub 与 Gitee
```
