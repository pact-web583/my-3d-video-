# Vodka Short — Locked Visual System

Source: `D:\3d-work\palette.png.png`
Canvas: 1080 × 1920, 30 fps, 990 frames.

## Color roles
- Base 60%: `#0D1117` — Obsidian.
- Surface 30%: `#111827`.
- Surface overlay: `rgba(17, 24, 39, 0.90)`.
- Surface border: `1.5px solid rgba(248, 250, 252, 0.16)`.
- Primary text: `#F8FAFC` — Ice White.
- Muted metadata: `#94A3B8` — Steel.
- Hero accent 10%: `#8B5CF6` — Electric Violet.
- Technical data: `#38BDF8` — Cyan.
- Alerts and power words: `#F59E0B` — Amber Gold.
- Hook numeral shadow: `0 8px 32px rgba(139, 92, 246, 0.45)`.
- Terminal shadow: `0 24px 60px rgba(0, 0, 0, 0.65)`.

## Typography
- Display: Anton 400 through `@remotion/google-fonts/Anton`.
- Interface: Montserrat 700 and 800 through `@remotion/google-fonts/Montserrat`.
- Technical metadata: JetBrains Mono 500 and 700 through `@remotion/google-fonts/JetBrainsMono`.
- Captions: Anton 64px, uppercase, `#F8FAFC`.
- Caption shadow: `0 4px 18px rgba(13, 17, 23, 0.95)`.

## Safe content box
- Horizontal origin: `left: 64px`.
- Content width: `824px`.
- Horizontal extent: `x: 64..888`.
- Primary content origin: `top >= 300px`.
- Caption origin: `left: 64px`, `width: 824px`, `bottom: 220px`.
- Caption scrim: 380px vertical gradient from `rgba(13,17,23,0.88)` to transparent.

## Motion
- Entrance easing: `Easing.bezier(0.16, 1, 0.3, 1)`.
- Entrance duration: 10 frames.
- Card drift: `scale: 1.00 -> 1.03`.
- Hook drift: `scale: 1.00 -> 1.06`.
- Evidence rack focus: `blur(7px) brightness(0.45)`.
- Highlight sweeps: Electric Violet behind the text.
- Highlight geometry: left-origin scaleX synchronized to word timestamps.

## Evidence surfaces
- Terminal card: 824px wide, compact auto height at `(64, 400)`, radius 18px, Obsidian fill, `32px 36px` padding.
- X post card: 824px wide, compact auto height at `(64, 420)`, radius 20px, Obsidian fill, `32px 36px` padding with 88px bottom space.
- Security modal: 824px wide, compact auto height at `(64, 440)`, radius 18px, `32px 36px` padding.
- Security modal border: `1.5px solid rgba(245, 158, 11, 0.55)`.
- Security modal top edge: `6px solid #F59E0B`.
- Status strips: Surface fill, 12px radius, Amber Gold border accents.

## Beat geometry
- Hook eyebrow: `(64, 310)`, 824px wide, Montserrat 800 44px, 3px tracking.
- Hook numeral: `(64, 368)`, 824px wide, Anton 156px, Electric Violet.
- DMCA body: Montserrat 700 40px, line-height 1.35.
- Fork title: `(64, 320)`, 824px wide, Anton 84px.
- Fork underline: 4px Electric Violet, animated width 0 → 320px.
- X quote: Montserrat 700 40px, line-height 1.38.
- Hardware metric: Anton 156px Cyan with Montserrat 800 44px label.
- Frame strip: `(64, 820)`, 824 × 180, clipped contents.
- Security headline: `(64, 320)`, 824px wide, Anton 76px Amber Gold.
- Closing lines: `(64, 720)` and `(64, 830)`, Anton 96px.
- Closing instruction: `(64, 966)`, 824px wide, Montserrat 800 36px, 3px tracking.
