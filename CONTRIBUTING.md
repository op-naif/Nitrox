# Contributing to Nitrox

Thanks for helping! Nitrox has **no build step** — edit the files and reload the extension.

## Run it

1. `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select this folder.
2. After editing, click the reload icon on the extension card, then open a new tab.

## Guidelines

- Keep it dependency-free (plain HTML/CSS/JS).
- Keep the visual identity: glass surfaces, restrained colour, calm motion.
- Anything that touches stored data must keep older saved data working (see `normalizeState` in `script.js`) and keep **old backup files importable**.
- Respect `prefers-reduced-motion` and the in-app Reduce motion setting.
- Test at small (≈320 px), tablet and large screens, and in both themes.
- Performance matters: avoid per-frame work when nothing is moving.

## Pull requests

1. Fork and create a branch.
2. Keep changes focused; describe what and why, with screenshots for UI changes.
3. Make sure the extension loads without console errors.

## Reporting bugs

Open an issue with your Chrome version, what you did, what you expected and what happened. Screenshots help a lot.
