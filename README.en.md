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

`@leftyer/ui` is the front-end base every more host depends on: notification helpers, page scaffolding and the style tokens (`ViewStyle`) that make the desktop windows look the same.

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
3. Tag and push: `git tag -a vX.Y.Z -m "..."` then `git push github vX.Y.Z`

A `v*` tag triggers `.github/workflows/publish.yml`, which publishes through GitHub Actions OIDC with Sigstore provenance — no token, no `npm pack`, no copying into each host's `vendor/`.

`tools/check-sync.ps1` group `[4]` verifies that every host declares `latest` and that the lock file matches this package's version.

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
- Styles never hard-code numbers: every colour, spacing and font size comes from `ViewStyle`
- No deprecated Ant Design props; no inline styles in host components