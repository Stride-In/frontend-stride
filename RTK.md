# RTK - Rust Token Killer

This repository uses `RTK.md` as the agent instruction file referenced by
`AGENTS.md`.

## Purpose

`rtk` is a token-optimized CLI proxy for shell commands. It should be used for
routine command execution when available.

## Command Rule

Prefer prefixing shell commands with `rtk`:

```bash
rtk git status
rtk npm run build
rtk npm run dev
rtk pytest -q
```

If `rtk` is unavailable or blocks a required workflow, run the command normally
and continue. Do not let the wrapper prevent verification or implementation.

## Raw Command Proxy

Use `rtk proxy` when the command must run without output filtering:

```bash
rtk proxy npm run build
rtk proxy git diff
```

## Meta Commands

```bash
rtk gain
rtk gain --history
rtk --version
```

## Verification

Before relying on RTK in a new environment, verify it exists:

```bash
rtk --version
rtk gain
```

If those commands fail, use the normal shell commands for the task.
