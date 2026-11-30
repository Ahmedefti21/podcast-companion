# Recast design direction

An episode reading desk for people who listen to learn. The distinctive interaction is the short path from insight to original passage, and from a missed question back to that passage.

## Tokens and composition

The interface is warm and editorial: calm, flowing and high in text contrast, without hard poster edges.

- Canvas: cream `#F8E9D1`. Burnt orange `#BE3F00` is reserved for the navigation rail, the practice band and quiz results.
- Brand: amber `#CC8800`. Primary buttons are amber pills with near-black `#1A0F05` text (white on amber fails contrast).
- Typography: Fraunces (soft optical serif) for headings, the wordmark and numbers, with an italic subtitle; Manrope for reading text and controls. Both are bundled locally via Fontsource. Labels are sentence case.
- Shape and depth: 8/14/24px radii, pill buttons and badges, round radios, hairline borders and soft warm shadows on cards and dialogs.
- Illustration: original SVG compositions (a sun setting behind terraces and a listening tower on the cover, ripples in the rail, a moon arc on the practice band). Colors come from CSS tokens.
- Dark mode is automatic through `prefers-color-scheme`; only tokens change.
- Numbering denotes actual source order or question order, not decoration.

## Interaction

- Command menu (Ctrl/⌘K) to jump to views, chapters and actions, fully keyboard-driven.
- Shortcuts: 1–4 switch views, `/` searches the transcript, `N` starts a new episode. Shortcuts are ignored while typing or when a dialog is open.
- Transcript search highlights matches and reports the match count.
- Practice shows a correct/missed progress meter; the overview band shows progress too.
- Toasts dismiss themselves after 4.5s with a visible countdown.
- Motion uses ease-out-quart: a staggered rise on load and view change, a sun-rise on the cover, a sliding evidence drawer. Reduced-motion users get immediate state changes.

## Boundaries

Visual polish is not equivalent to a launched multi-tenant SaaS. Accounts, durable storage, user-specific quotas, production monitoring and a verified deployment still require separate implementation and decisions. The current tab-only storage disclosure remains visible in the input flow.

Avoid a marketing landing page, invented listening times, fake playback controls, endless card grids, and unsubstantiated confidence percentages.
