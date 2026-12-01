# Contributing

This repository is the source of the AXYON language extension for Visual Studio
Code (publisher `axyon-lang`). The extension is a client for the AXYON language
server `axyon-ls` plus a TextMate grammar and language configuration for `.axpy`
files. The compiler and the language server live elsewhere; this repository does
not contain them.

## Build and run

```bash
npm ci --ignore-scripts
npm run compile        # type check (tsc) and bundle (esbuild) into out/extension.js
```

Press F5 in VS Code to start an Extension Development Host. The extension looks
for `axyon-ls` through the `axyon.server.path` setting, then on `PATH`. Set the
setting in the development host to test a particular server build.

## Package locally

```bash
npx vsce package --no-dependencies
code --install-extension axyon-vscode-*.vsix   # or the .vsix name you chose with --out
```

## Keeping the grammar in step with the language

`syntaxes/axyon.tmLanguage.json` lists the language's keywords, built-in types
and decorators. It does not follow the compiler automatically: when the language
gains or loses a keyword, update the grammar in the same release cycle.

## Releasing

Releases are published by `.github/workflows/publish-vscode-extension.yml`.

1. Update `version` in `package.json` (plain `X.Y.Z`) and add an entry to
   `CHANGELOG.md`. Merge that change.
2. Push a tag `vX.Y.Z` on the merge commit. The tag must equal the version in
   `package.json`, or the workflow fails.
3. The `package` job builds the `.vsix` without any secret. The `publish` job
   then waits for approval in the `vscode-marketplace` environment, verifies the
   package checksum, checks the token and publishes.

A Marketplace version number can be used once, so fix a bad release with a new
version, not by re-publishing.

### One-time setup (repository admin)

- Create a Marketplace personal access token for the publisher with the
  "Marketplace > Manage" scope and "All accessible organizations". Never put it
  in the repository, an issue or a chat.
- Create the GitHub environment `vscode-marketplace` with required reviewers, a
  deployment tag policy that admits only `v*` tags, and the environment secret
  `VSCE_PAT`.

## Licence

Contributions are accepted under the Apache License 2.0 with LLVM Exceptions
(see `LICENSE`). Third-party notices for the bundled packages are in
`THIRD_PARTY_NOTICES.txt`; regenerate them when dependencies that are bundled
into `out/extension.js` change.
