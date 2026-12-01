# AXYON™ for Visual Studio Code

Language support for [AXYON™](https://github.com/axyon-lang/axyon) (`.axpy`
files): syntax highlighting and the AXYON language server (`axyon-ls`).

## Features

- Syntax highlighting and bracket/comment configuration for `.axpy` files.
- Through the language server: diagnostics, hover, completion, go to
  definition, document and workspace symbols, rename, formatting, semantic
  tokens, code actions and signature help. Which of these work for a given
  package depends on the `axyon-ls` version you run; navigation and hover can be
  limited in packages that declare dependencies.

## Requirements

The extension is a client for `axyon-ls` and does not include it. Install the
AXYON toolchain so that `axyon-ls` is on your `PATH`, or point the extension at
the binary with the `axyon.server.path` setting. If the server is not found,
the extension shows an error and highlighting still works.

## Settings

| Setting | Default | Description |
|---------|---------|-------------|
| `axyon.server.path` | `""` | Path to the `axyon-ls` executable. If empty, `PATH` is searched. |
| `axyon.trace.server` | `off` | Trace the communication between VS Code and the language server (`off`, `messages`, `verbose`). |

## Commands

- **AXYON: Restart Language Server**
- **AXYON: Show Server Logs**

## License

Copyright (c) 2026 Anyon Systems Inc. Licensed under the Apache License,
Version 2.0 with LLVM Exceptions; see `LICENSE`. This covers the extension only.
It does not include `axyon-ls` or the AXYON compiler, which have their own
terms, and it grants no rights to the AXYON name or marks.

AXYON is a trademark of Anyon Systems Inc.
