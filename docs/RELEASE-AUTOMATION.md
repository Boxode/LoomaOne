# Release automation: app repos → website downloads

When an app repository (LoomaDocs, Looma One, …) publishes a GitHub Release, this site updates its
download buttons, file sizes, hashes and version labels on its own. Installers are downloaded
straight from **GitHub Releases**, not from the CDN.

```
app repo: build (Win/macOS/Linux) → publish GitHub Release → send `app-release` dispatch
                                                                   │
this repo: .github/workflows/update-catalog.yml ◄──────────────────┘
           node scripts/update-catalog.mts   (reads the release from GitHub)
           typecheck + tests → commit to main → Cloudflare builds and deploys
```

## Linked repositories

| App id         | Repository            |
| -------------- | --------------------- |
| `looma-one`    | `Boxode/looma-one`    |
| `looma-docs`   | `Boxode/looma-docs`   |
| `looma-sheets` | `Boxode/looma-sheets` |
| `looma-slides` | `Boxode/looma-slides` |
| `looma-pdf`    | `Boxode/looma-pdf`    |

The binding lives in the catalog (`repo`). A dispatch for an app is rejected unless it comes from that
exact repository. Downloads switch from the CDN placeholders to GitHub Releases at each app's first release.

## What the site does

- The dispatch only says `{app, version, repo}` (optionally `tag`, default `v<version>`).
- `scripts/update-catalog.mts` fetches that release from GitHub and builds the catalog entry from the
  **real** assets: file name, size and sha256 (GitHub's `digest`, or it hashes the download).
- File type → slot: `.msi` Windows, `.exe` Windows installer, `*portable*.zip` (+ `arm64`) portable,
  `.dmg` macOS, `.AppImage` / `.deb` / `.rpm` Linux. Anything else (`latest.json`, `.sig`, …) is ignored.
- Tauri builds one `.msi` per WiX language (`…_en-US.msi`, `…_es-ES.msi`). The site has a single `.msi`
  slot, so the **`en-US`** one is used and the other variants stay on the release page. Any other case of two
  files for one slot still fails the run, so a wrong release is never published silently.
- The entry's platforms are **rebuilt** from the release, so a platform missing from a new release
  disappears instead of linking to a file that no longer exists.
- Both copies of the catalog are rewritten identically:
  `src/features/desktop-distribution/data/cdn-catalog.json` and `public/cdn/catalog/apps.json`.
- Version labels in the copy (hero, FAQ, app pages, JSON-LD) come from the catalog
  (`src/shared/lib/release-versions.ts`), so nothing is edited by hand.
- A coming-soon app becomes `available` on its first release.

## Safety rules (enforced in code, tested)

- App id must be one of `looma-one|docs|sheets|slides|pdf`; version must be semver; repo owner must be
  the owner of this repository; tags are restricted to `[A-Za-z0-9._-]`.
- Drafts and pre-releases are refused. Downgrades are refused. A release with two files for the same
  slot, or with no recognisable installer, is refused. The workflow fails and nothing is committed.
- The payload is passed through an environment variable, never interpolated into a shell command.
- The commit is made only after `typecheck` and the full test suite pass.

## One-time setup

1. **App repos must be public**, or the download links will 404 for visitors (release assets of
   private repos need authentication).
2. Create a **fine-grained personal access token** limited to _this_ repository with
   **Contents: Read and write**, and save it in each app repo as the secret `SITE_DISPATCH_TOKEN`.
   (`repository_dispatch` needs write access to the receiving repo.)
3. If `main` is protected, allow `github-actions[bot]` to push to it, or the last step fails.
4. In the app repo, publish the release as **non-draft** (with `tauri-apps/tauri-action`, set
   `releaseDraft: false`, or publish the draft before the notify job).

## Step to add to each app's release workflow

Put it in a job that runs **after** the release is published (`needs: <release job>`):

```yaml
notify-site:
  needs: release
  runs-on: ubuntu-latest
  steps:
    - name: Tell the website about this release
      env:
        GH_TOKEN: ${{ secrets.SITE_DISPATCH_TOKEN }}
        VERSION: ${{ needs.release.outputs.version }} # e.g. 0.2.0 (no leading v)
      run: |
        gh api repos/Boxode/looma-website/dispatches --method POST \
          -f event_type=app-release \
          -f 'client_payload[app]=looma-docs' \
          -f "client_payload[version]=$VERSION" \
          -f "client_payload[repo]=$GITHUB_REPOSITORY"
```

Replace `looma-docs` with the app id. `Boxode/looma-website` is this website's repository (the one Cloudflare builds), not the `looma-one` app. If your tags
are not `v<version>` (for example Tauri's `app-v0.2.0`), also send `-f 'client_payload[tag]=<tag>'`.

## Trying it by hand

_Actions → Update download catalog → Run workflow_ with
`{"app":"looma-docs","version":"0.2.0","repo":"<owner>/<repo>"}`, or locally:

```bash
RELEASE_PAYLOAD='{"app":"looma-docs","version":"0.2.0","repo":"<owner>/<repo>"}' \
  node scripts/update-catalog.mts
```

## Limits worth knowing

- GitHub does not publish a download quota for release assets, and asset downloads are not metered like
  the API, but it is not a contractual "unlimited": heavy abuse can be throttled. Each file may be up to
  2 GiB. If traffic ever grows a lot, the catalog supports going back to a CDN per app (entries without
  `repo` keep using `cdn.getlooma.one`).
- Until an app sends its first release, its entry still points at the CDN placeholders with
  `PENDING_RELEASE_BUILD_HASH`.
