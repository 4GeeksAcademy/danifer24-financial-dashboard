---
name: financial-dashboard-release
description: Use when preparing frontend changes to this financial dashboard for review or deployment.
---

# Financial Dashboard Release QA

## Objective

Ship focused dashboard changes that preserve the React/Vite architecture and are usable with keyboards and assistive technology.

## Inputs

- The changed screen or component and its intended behavior.
- Relevant project rules in `.agents/rules/` and current context in `memory-bank/`.
- Existing frontend scripts in `frontend/package.json`.

## Procedure

1. Trace the changed UI to its existing component, API type, and data mapper before editing.
2. Keep the implementation in React/Vite. Do not introduce Next.js APIs such as `next/image` or `next/font`.
3. Check semantic headings and landmarks, accessible names for interactive controls, live announcements for loading/errors, keyboard access, visible focus, and text contrast.
4. Preserve stable dimensions for dashboard charts. Only add lazy loading, new dependencies, or other performance changes when measurements show a benefit for this initial dashboard view.
5. Update directly related memory-bank documentation when a verified quality baseline or workflow changes.
6. Report the changed files, the reason for each change, validation commands and results, and any manual checks that remain.

## Outputs

- A minimal, reviewable implementation with file-level rationale.
- Relevant lint, test, and build results using the existing frontend scripts.
- A short record of remaining limitations or checks that require a running app.

## Acceptance criteria

- Keyboard focus is visible and interactive chart content can be explored without a pointer.
- Loading and error states are understandable to assistive technology.
- Text and chart indicators remain distinguishable without relying only on color.
- No framework migration or speculative performance optimization is introduced.
- Relevant frontend lint, tests, and build pass, or any environment blocker is reported explicitly.
