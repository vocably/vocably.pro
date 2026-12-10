# CLAUDE.md

Guidance for Claude Code when working in `marketing/`.

## What this is

An internal, local-only tool for making Vocably's social media images. It follows the idea of `../app-stores/`, simplified:

- English only, so there are no language groups or localization files.
- Every sidebar item is a marketing message (e.g. "iOS Translations"). Selecting it renders the message's image once per platform: Telegram, Discord, LinkedIn and Reddit. The images look almost identical and differ only in size.
- **Download ZIP** downloads `<message-id>.zip` with one PNG per platform (`telegram.png`, `discord.png`, `linkedin.png`, `reddit.png`) and the post text in `text.txt`. The post text is also shown above the images with a **Copy** button. **Download all** downloads `marketing.zip` with one folder per message.

It is a standalone Vite + React 19 + TypeScript app, not an npm workspace of the monorepo: it has its own `package-lock.json` and `node_modules`, does not depend on any `@vocably/*` package, and CI does not build it. Components it shares with app-stores (`Logo`) are copies, not imports, so the two projects don't share a React instance or `node_modules`.

## Commands

Run from `marketing/`:

```bash
npm install
npm run marketing    # Vite dev server on http://localhost:8070 (fixed port), opens the page in the browser
npm run build        # tsc -b type-check + vite build into dist/
npm run lint         # oxlint
```

There are no tests.

## Validating changes

Validate every change on http://localhost:8070 before calling it done. If 8070 is taken, a dev server is probably already running: reuse it. Check the preview of every platform of the changed message in Chrome (claude-in-chrome tools) and read the console for errors. `npm run build` and `npm run lint` passing is not enough on its own.

## Structure

- `src/platforms.ts`: the `Platform` list (id, name, width, height) and `isLandscape(platform)`. `id` becomes the PNG name. None of the platforms requires one size; the values are common recommendations, explained next to each.
- `src/messages/`: one component per message, receiving `platform`. Register it in `messages/index.ts` with an `id` (the ZIP name), a sidebar `name` and the post `text` that goes with the images, the same on every platform.
- `src/templates/Split.tsx`: the shared layout: a plain white background, the text on the left and a visual on the right (usually a phone that may bleed off the bottom). Square platforms get tighter spacing.
- `src/components/IPhone17.tsx`: `iphone-17.png`, an iPhone 17 facing the viewer with its shadow baked in. The component's box is the phone without the shadow, plus room on the right for the shadow. Its children render on a flat screen that a `matrix3d` projects onto the screen in the image, which also fits a turned phone; the screen corners are measured in the PNG's pixels, so re-measure them if the image changes.
- `src/components/`: mocks and building blocks. `IosTranslator` mimics `mobile-app/ios/VocablyTranslate/Views` (LookUpView, ResultItemView, Theme).
- `src/Canvas.tsx`: renders its children at the platform's full size in a `data-canvas` node (with `data-platform` naming the PNG), scaled down for the preview.
- `src/exportZip.ts`: captures every `[data-canvas]` with `html-to-image` at `pixelRatio: 1` and zips them with `fflate`.

## Conventions

- Size things relative to the canvas (`cqmin`) or derive pixel sizes from `platform.width`/`height`, so one design fits every platform.
- One design per message: branch on `isLandscape(platform)` only for sizes, not for different content.
- UI texts follow the root CLAUDE.md: no emoji, and never "we"/"us"/"our".

## Debugging

The export pitfalls are the same as in `../app-stores/CLAUDE.md` (fonts not loaded, cross-origin images, a `transform` on the canvas root, clipping, html-to-image stalling in a hidden tab). Check an exported file's size with `sips -g pixelWidth -g pixelHeight telegram.png`.
