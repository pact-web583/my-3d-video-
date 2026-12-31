# VodkaShort V2 — Local Production Rules

## Execution
- Work only inside `D:\3d-work\my-3d-video-` and its approved source assets.
- Never render, open Chrome, start Remotion Studio, or run the dev server locally.
- Render only through `.github/workflows/render.yml` on GitHub Actions.
- Run only approved short-clip FFmpeg slicing, `ffprobe`, conditional WhisperX, and `npx tsc --noEmit` locally.
- Mount only `voiceover.mp3`; never mount music or SFX.
- Preserve `public/voiceover.mp3`, all four proof PNGs, and valid WhisperX captions.

## Remotion
- Write 100% React/Remotion code; never create HTML or GSAP files.
- Drive every animation deterministically with `useCurrentFrame()`, `interpolate()`, and `spring()`.
- Never use CSS animations, random timers, deprecated `useVideoTexture`, or `useOffthreadVideoTexture`.
- Pass `layout="none"` to every layout-free `Sequence`, especially inside `ThreeCanvas`.
- Keep the composition at 1080×1920, 30 fps, and 990 frames.
- Bridge B-roll continuously: 0→167→345→613→811→990, with zero blank frames.
- Lock captions, cuts, highlights, and stamps to exact WhisperX `startMs`/`endMs` timings.
- Use muted, full-bleed, center-covered B-roll with subtle 1.0→1.06 camera drift.
- Set Middle 3 playback to `0.95` or loop it; never allow a freeze or source underrun.

## Seven-Number Theory bans
- Never use pure `#000000` voids.
- Never clip or crop raw PNG text.
- Never draw scribbled SVG lines over letters.
- Never block footage with opaque solid circles.
- Never put dark-red text directly on a dark background.
- Never hold any composition statically for more than 2.2 seconds.
- Never use linear easing.

## Locked palette
- `SLATE_DARK = '#1A2630'`
- `STEEL_DEEP = '#0E5381'`
- `STEEL_MID = '#357EB3'`
- `ICE_BLUE = '#A6CEEC'`
- `CRIMSON_DEEP = '#800000'`
- `RUST_RED = '#982B1C'`
- `BONE_TAN = '#DAD4B5'`
- `BONE_CREAM = '#F2E8C6'`

## Contrast law
- Use slate, crimson, or rust ink only on bone-paper cards.
- Over video or dark scrims, use cream or ice-blue text only.
- When danger text appears over video, use cream text on a rust or crimson highlighter bar.
- Keep every focal element readable at mobile destination size.

## Editorial proof cards
- Rebuild each receipt as a crisp, full-width vector editorial card; never zoom a raw skinny PNG.
- Use bone-cream paper, a bone-tan hairline, subtle deterministic paper grain, and deep directional slate shadow.
- Include the specified source badge and verified receipt copy.
- Use a `perspective(1200px)` rig with 10-frame `Easing.bezier(0.16, 1, 0.3, 1)` entry.
- Tilt from `rotateX(5deg)`/`rotateY(-4deg)` to `rotateX(1.5deg)`/`rotateY(0deg)`.
- Continue a gentle 0.96→1.09 camera zoom while reading.
- Sweep a deterministic left-to-right highlighter behind the key phrase, never above its letters.
- Rack the active background to `blur(6px) brightness(0.55)` and exit with an 8-frame zoom-out.
- Keep the entire card and all text inside safe margins throughout the camera move.

## Captions and typography
- Load Anton and Montserrat 700/800 through `@remotion/google-fonts`.
- Place captions at `bottom: 220px` with `padding: 0 72px` over a soft slate bottom scrim.
- Show at most 2–3 uppercase words per page.
- Use cream words with dark shadows; pop the active word 0.92→1.08→1.0 in four frames.
- Color the active normal word ice blue.
- Put danger/stat words in cream over a tight rust highlighter swipe.
- Keep Anton for headlines and Montserrat for metadata and labels.

## Visual grammar
- Use real footage and supplied evidence only; use the proof PNGs as source references, not cropped artwork.
- Make motion explain cuts, state changes, evidence, and causality rather than decorate.
- Prefer one large readable focal object per beat and uncluttered editorial layouts.
- Use transparent open-arc SVG for the tachometer; never add an opaque gauge circle.
- Keep all source badges, stamps, labels, and closing text inside the locked contrast system.

## Delivery
- Verify every sliced clip is at least 5.5 seconds and strictly below 15 MB.
- Preserve the exact GitHub Actions VodkaShort render command and required flags.
- Finish with `npx tsc --noEmit`; fix TypeScript rather than weakening configuration.
- Report only the requested verification evidence.
