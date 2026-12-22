# @leftyer/ui

**more-ui：定位前端基座 ——长眉罗汉（Abheda）：长眉垂目，一笔一画都不马虎**。

more 系列所有前端仓共用的 UI 基座，单一真源。凡 `frontend/package.json` 声明 `@leftyer/ui` 的仓即消费者（当前 14 个），名单由 `check-sync` 从磁盘推导，不再手写。

## 内容

- `notify`：`errMsg` / `failToast` / `toastCode` / `isFormValidateError`，统一异常与 code 提示
- `page`：`usePage` / `DetailFooter` / `EditFooter` / `useCrudActions`，分页列表与弹窗基座

## 用法

消费仓直接引用公共 registry 上的最新版本，不再使用本地 tarball：

```json
{
  "dependencies": {
    "@leftyer/ui": "latest"
  }
}
```

## 发版

1. 修改 `package.json` 的 `version`
2. 提交并推送 `master`
3. 打 tag 并推送：`git tag -a vX.Y.Z -m "..."` + `git push origin vX.Y.Z`

`v*` tag 会触发 `.github/workflows/publish.yml`，由 GitHub Actions 通过 OIDC 可信发布直接发到 npm，附 Sigstore provenance。全程不需要 token，也不需要先 `npm pack` 再覆盖各端 `vendor/`。

`tools/check-sync.ps1` 的第 [4c] 组逐个校验消费仓：`@leftyer/ui` 声明为 `latest`，且 lock 版本与本包 `version` 同版。

## 发布顺序

跨仓依赖只能按此顺序发版，跳步会导致 `go.sum` 校验失败或前端装到旧包。

1. `more-kit` 打 tag：主模块 `vX.Y.Z`，子模块 `shell/vX.Y.Z`、`http/vX.Y.Z`。
2. `more-api` 打 tag `vX.Y.Z`，它是 `more-web/go.mod` 唯一钉住的版本。
3. `more-web` 执行 `go get github.com/Leftyer/more-api@vX.Y.Z` → `go mod tidy` → 提交推送。
4. `more-ui` 执行 `npm version X.Y.Z` → 推 `vX.Y.Z` tag，GitHub Actions 用 OIDC 直接发 npm。
5. `more-empty` / `more-daily` 执行 `go get github.com/Leftyer/more-kit@vX.Y.Z` 与 `github.com/Leftyer/more-kit/shell@vX.Y.Z`，三端再 `npm i @leftyer/ui@latest`。

本地总闸（需六仓同级目录）：`pwsh -File more-kit\tools\check-sync.ps1`。

## 约定

- 注释只用 `/** ... by:Leftyer dt:2024-08-06 */`，`//` 仅限 `/// <reference />`
- 样式不硬编码：颜色、间距、字号一律走 `ViewStyle` / `TOKEN`，宿主组件不写内联 style 字面量
- 不用 antd 废弃属性（`bordered` → `variant`）
- 代码紧凑：单行 `if` 可省 `{}`，lambda 不换行，非必须的 Promise 加 `void`

## 开发速查

- `src/index.ts` 是唯一出口，新增组件必须在此导出
- `transport.ts` 只做注入式配置，禁止探测宿主全局（Wails / Tauri 一律由宿主注入）
- 页面下沉口径：各宿主同名文件内容完全一致才搬进本库，差异留宿主
- 宿主依赖写 `latest`，发版后到宿主重装依赖才生效；`peerDependencies` 全 `latest`，禁止锁成区间
- `devDependencies` 固定到具体版本（以 `package-lock.json` 为准），只有 `peerDependencies` 保持 `latest`
- `typescript` 钉在 `6.0.3`：7.x 是大版本，tsc 行为未验证，升级须单独一轮跑 `npm run build` 全绿后再放开
- 仓库里不留 tgz，`pack:local` 产物验证完即删
- 发版只走 `v*` tag + `.github/workflows/publish.yml` 的 OIDC 发布，不再手工 `npm publish` by:Leftyer dt:2024-08-06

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