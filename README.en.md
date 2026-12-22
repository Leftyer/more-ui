<div align="center">

# @leftyer/ui

**Shared React UI base for the more family**

*One source of truth for notifications, page scaffolding and style tokens; every host installs `latest` from the public registry.*

<br>

![react](https://img.shields.io/badge/React-19-61dafb)
![antd](https://img.shields.io/badge/Ant%20Design-6-1677ff)
![npm](https://img.shields.io/badge/npm-@leftyer%2Fui-cb3837)

</div>

---

## 1. What this is

`@leftyer/ui` is the front-end base every more host depends on: notification helpers, page scaffolding and the style tokens (`ViewStyle`) that make the desktop windows look the same. Any repo whose `frontend/package.json` declares `@leftyer/ui` is a consumer (14 today); the list is derived from disk by `check-sync`, not maintained by hand.

One line: **more-ui — front-end base — Long-Brow Arhat (Abheda): brows low and steady, not one stroke done carelessly.**

## 2. Contents

| Export | Purpose |
| --- | --- |
| `notify` | `errMsg`, `failToast`, `toastCode`, `isFormValidateError`: unified error and code messaging |
| `page` | `usePage`, `DetailFooter`, `EditFooter`, `useCrudActions`: paged lists and modal base |
| `ViewStyle` | Layout, spacing, colour and typography tokens |

## 3. Usage

```json
{
  "dependencies": {
    "@leftyer/ui": "latest"
  }
}
```

Hosts always resolve the newest published version from the public registry; no local tarballs.

## 4. Release

1. Bump `version` in `package.json`
2. Commit and push `master`
3. Tag and push: `git tag -a vX.Y.Z -m "..."` then `git push origin vX.Y.Z`

A `v*` tag triggers `.github/workflows/publish.yml`, which publishes through GitHub Actions OIDC with Sigstore provenance — no token, no `npm pack`, no copying into each host's `vendor/`.

`tools/check-sync.ps1` group `[4c]` checks every consumer: it must declare `@leftyer/ui` as `latest`, and its lock version must match this package's `version`.

## 5. Release order

Cross-repo dependencies can only be released in this order; skipping breaks `go.sum` or installs stale packages.

1. `more-kit` tags: main module `vX.Y.Z`, submodules `shell/vX.Y.Z`, `http/vX.Y.Z`.
2. `more-api` tags `vX.Y.Z`.
3. `more-web` runs `go get github.com/Leftyer/more-api@vX.Y.Z` → `go mod tidy` → push.
4. `more-ui` runs `npm version X.Y.Z` → push the tag; Actions publishes to npm.
5. `more-empty` / `more-daily` upgrade `more-kit` and `more-kit/shell`, then `npm i @leftyer/ui@latest`.

Local gate: `pwsh -File more-kit\tools\check-sync.ps1`.

## 6. Conventions

- `/** */` only; `//` limited to `/// <reference />`
- Styles never hard-code numbers: every colour, spacing and font size comes from `ViewStyle` / `TOKEN`
- No deprecated Ant Design props; no inline styles in host components
- Compact code: single-statement `if` drops the braces, lambdas stay on one line, fire-and-forget promises get `void`

## 7. Development notes

- `src/index.ts` is the only entry: every new component is exported there
- `transport.ts` is injection-only; never probe host globals (Wails / Tauri inject their own)
- A page moves here only when the same file is byte-identical across hosts; differences stay in the host
- Hosts declare `latest`; reinstalling the host's dependencies is what actually picks a release up
- `peerDependencies` stay `latest` (never a range); `devDependencies` are pinned to exact versions, `package-lock.json` is the reference
- `typescript` is pinned to `6.0.3`: 7.x is a major with unverified `tsc` behaviour, so it needs its own round with a green `npm run build`
- No tarballs in the repo: `pack:local` output is verified then deleted
- Release only through a `v*` tag and `.github/workflows/publish.yml` (OIDC), never a manual `npm publish`

## Naming and release

| Item | Value |
| --- | --- |
| Package | `@leftyer/ui` (`package.json`) |
| Artifact | `dist\`, produced by `npm run build` (tsc) |

```bash
npm ci                     # install dependencies
npm run lint               # eslint --max-warnings 0
npm run build              # tsc output in dist\
npm run pack:local         # npm pack locally to inspect the tarball

git tag -a vX.Y.Z -m "Release vX.Y.Z"   # pushing a v* tag triggers the GitHub Actions OIDC trusted publish
git push origin vX.Y.Z                  # push the tag: origin fans out to GitHub and Gitee
```