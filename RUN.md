You are a senior fullstack engineer and UI/UX designer. Build a complete, production-ready web application called "Check IP" — a single-page IP checker utility tool. Follow every instruction precisely.

---

## 🎯 PROJECT OVERVIEW

App Name: Check IP
Tagline: "Know Your IP, Instantly."
Built by: Curzy
Website: https://curzy.my.id/
GitHub: https://github.com/Curzyori
Deploy Target: Vercel (zero config, no backend server needed)

---

## 🛠️ TECH STACK

- Framework: Next.js 14 (App Router, TypeScript)
- Styling: Tailwind CSS
- Font: JetBrains Mono (IP/mono display) + Inter (body) via next/font/google
- IP Data API: https://ipapi.co/json/ (free, no API key required)
- Icons: lucide-react
- Deploy: Vercel-ready (no extra config needed)

---

## 🎨 DESIGN SYSTEM (DESIGN.md — Terminal Dark)

Follow this design token system strictly. Do NOT use any other colors or spacing not listed here.

### Color Palette
- Background primary: #0a0a0a
- Background surface: #111111
- Background card: #161616
- Border default: rgba(255, 255, 255, 0.07)
- Border hover: rgba(255, 255, 255, 0.15)
- Accent primary: #00ff88 (terminal green)
- Accent glow: rgba(0, 255, 136, 0.15)
- Text primary: #f0f0f0
- Text secondary: #888888
- Text muted: #444444
- Text on accent: #000000
- Error: #ff4444
- Warning: #ffaa00

### Typography
- Display (IP address): JetBrains Mono, weight 700, size 2.5rem–3.5rem, letter-spacing -0.02em
- Heading: Inter, weight 600, size 1.25rem
- Label: Inter, weight 500, size 0.75rem, uppercase, letter-spacing 0.08em, color text-secondary
- Body: Inter, weight 400, size 0.875rem
- Monospace small: JetBrains Mono, weight 400, size 0.8rem

### Spacing Scale
- xs: 4px | sm: 8px | md: 16px | lg: 24px | xl: 32px | xxl: 48px | section: 80px

### Radius Scale
- sm: 6px | md: 10px | lg: 16px | pill: 9999px

### Elevation / Depth
- Card: border 1px solid border-default, no box-shadow
- Card hover: border-color transitions to border-hover, subtle glow: 0 0 0 1px accent-glow
- No drop shadows anywhere except accent glow on focus states

### Animation
- All transitions: 200ms ease
- IP load: fade-in + slide-up 300ms ease-out
- Copy success: scale 0.95 → 1.0 + color flash to accent
- Loading skeleton: pulse animation on placeholder bars
- Refresh spin: rotate 360deg 600ms ease

---

## 🖼️ LOGO — Generate Programmatically

Create the logo as an SVG React component at `components/Logo.tsx`.

Logo concept: A globe/network icon merged with a location pin or signal rings. The icon should feel like "network + location". Use only these colors: #00ff88 (accent) and #f0f0f0 (white).

SVG Logo specifications:
- ViewBox: 0 0 40 40
- Icon: Concentric signal arcs (3 arcs, like WiFi rotated) centered on a dot
- The arcs should use stroke, not fill, strokeWidth 2, rounded linecap
- Outermost arc: opacity 0.4, color #00ff88
- Middle arc: opacity 0.7, color #00ff88
- Inner arc: opacity 1.0, color #00ff88
- Center dot: fill #f0f0f0, radius 2.5
- Wordmark next to icon: "check" in Inter weight 400 color #888888, "ip" in Inter weight 700 color #f0f0f0
- Total lockup: icon left + wordmark right, vertically centered

---

## 📋 FEATURES TO BUILD

### Feature 1: Auto IP Detection (on page load)
- Fetch from https://ipapi.co/json/ using server-side Next.js API route at /api/ip/route.ts
- The API route proxies the request (avoids CORS + hides origin from client)
- Return JSON: { ip, city, region, country_name, country_code, org, timezone, version }
- On the client: fetch /api/ip on mount, show skeleton loader while fetching
- Handle errors gracefully with a retry button

### Feature 2: Main IP Display Card
The hero element. Centered on page. Card with bg #161616, border, padding 48px.

Layout inside card (top to bottom):
1. Small label: "YOUR IP ADDRESS" — uppercase, text-secondary, letter-spacing wide
2. IP Address: massive JetBrains Mono display text, color #f0f0f0, with a blinking cursor character ▋ that fades after 2 seconds
3. IP Version badge: pill badge "IPv4" or "IPv6" — border accent, text accent, bg accent-glow, font mono small
4. Divider: 1px border-default
5. Info grid: 2-column grid of detail rows (see fields below)
6. Action buttons row at bottom

### Feature 3: Info Grid Fields
Display these fields in a 2-column responsive grid (1-col on mobile):

Each field is a row with:
- Label (uppercase small, text-secondary)
- Value (Inter weight 500, text-primary)
- Optional icon from lucide-react (small, 14px, text-muted)

Fields:
- 🌍 Country: flag emoji + country name
- 🏙️ City: city name
- 📍 Region: region/state
- 🏢 ISP / Org: org field (truncate at 30 chars)
- 🕐 Timezone: timezone string
- 📡 IP Version: IPv4 or IPv6

### Feature 4: Action Buttons
Two buttons below the info grid:

Button 1 — "Copy IP"
- Style: solid bg accent (#00ff88), text black, pill shape, weight 600
- Icon: Copy (lucide) left side
- On click: copy IP to clipboard
- Success state: icon changes to Check, text becomes "Copied!", bg stays accent
- Reset after 2 seconds

Button 2 — "Refresh"
- Style: ghost button, border border-default, text text-secondary, pill shape
- Icon: RefreshCw (lucide) left side
- On click: re-fetch /api/ip, spin the icon during loading
- Transitions smoothly back to idle state

### Feature 5: Loading Skeleton
While fetching, show animated skeleton placeholders:
- IP display area: wide skeleton bar, height 56px, rounded-md, pulse animation
- Each info field: short skeleton bar, height 16px, width varies, pulse animation
- Skeleton color: #1f1f1f with shimmer animation from left to right

### Feature 6: Error State
If fetch fails, show inside the card:
- Icon: WifiOff (lucide), color #ff4444, size 32px
- Heading: "Connection Failed"
- Sub: "Could not detect your IP address."
- Button: "Try Again" — same style as Refresh button

### Feature 7: Header
Minimal top header, height 56px, sticky, bg #0a0a0a, border-bottom 1px border-default, backdrop-blur.

Left: Logo component (icon + wordmark)
Right: "GitHub" link → https://github.com/Curzyori — ghost pill button, icon Github (lucide)

### Feature 8: Footer
Bottom of page, border-top 1px border-default, padding 24px, centered.

Line 1: "Built by Curzy · curzy.my.id" — text-muted, small
Line 2: "Open Source · MIT License" — text-muted size 11px
Both lines link: curzy.my.id → http://curzy.my.id/

### Feature 9: Page Meta (SEO)
In layout.tsx:
- title: "Check IP — Know Your IP, Instantly"
- description: "Free IP address checker. Instantly detect your public IP, location, ISP, and timezone."
- og:title, og:description, og:url
- themeColor: #0a0a0a
- favicon: generate a simple favicon using the accent color

---

## 📁 FILE STRUCTURE

Generate exactly these files:
check-ip/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   └── api/
│       └── ip/
│           └── route.ts
├── components/
│   ├── Logo.tsx
│   ├── IPCard.tsx
│   ├── InfoGrid.tsx
│   ├── ActionButtons.tsx
│   ├── SkeletonCard.tsx
│   ├── ErrorCard.tsx
│   ├── Header.tsx
│   └── Footer.tsx
├── types/
│   └── ip.ts
├── public/
│   └── favicon.svg
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md

---

## 📐 LAYOUT RULES

- Page: min-height 100vh, flex column, justify-between
- Main content: flex-1, flex, items-center, justify-center
- Card: max-width 560px, width 100%, margin auto
- Mobile: full-width card with padding 24px horizontal
- Desktop: card floating centered with padding 48px
- No horizontal scrollbar at any viewport
- All interactive elements minimum 44px touch target height

---

## 🔧 ADDITIONAL REQUIREMENTS

1. All TypeScript — no `any` types, define proper interfaces in types/ip.ts
2. No useState for server data — use useEffect + fetch pattern cleanly
3. API route must set proper cache headers: `Cache-Control: no-store`
4. All Tailwind classes — no inline styles except for dynamic values (e.g. opacity)
5. The app must score 95+ on Lighthouse performance
6. Zero dependencies outside of: next, react, tailwind, lucide-react
7. README.md must include: project description, local setup (npm install + npm run dev), deploy to Vercel instructions, credits (Built by Curzy)

---

## ✅ DONE CRITERIA

The app is complete when:
- [ ] npm run dev starts without errors
- [ ] IP is auto-detected and displayed on load
- [ ] All 6 info fields populate correctly
- [ ] Copy button works and resets after 2s
- [ ] Refresh button re-fetches and animates
- [ ] Skeleton shows during loading
- [ ] Error state shows on fetch failure with retry
- [ ] Header shows logo + GitHub link
- [ ] Footer shows Curzy branding
- [ ] Mobile layout looks correct at 375px width
- [ ] Ready for `vercel deploy` with zero config

Start building now. Generate all files completely. Do not truncate any file.