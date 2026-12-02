# HStream

> A modern, lightweight, zero-login Live TV streaming web application powered by **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **hls.js** — designed for instant desktop viewing and smooth playback on low-end 4 GB RAM Linux TV boxes.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![hls.js](https://img.shields.io/badge/hls.js-1.5-FF6B00)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

---

## Screenshots

### Netflix-Style Home Screen (Spotlight Carousel & Category Strips)
![HStream Home Screen](docs/screenshots/home-screen.png)

### Dark Mode Theater Player (Default `#0B0F19`)
![HStream Dark Mode Theater Player](docs/screenshots/dark-mode.png)

### Light Mode (`#F8FAFC`)
![HStream Light Mode](docs/screenshots/light-mode.png)

### Categorized Channel Guide & Quick Dial
![HStream Categorized Channel Guide](docs/screenshots/channel-guide.png)

---

## Key Features

- **100% Free & Legal Stream Sources Only**
  - **Public Free-to-Air HLS (`.m3u8`)** rendered via `hls.js` with native HTML5 `<video>` fallback.
  - **Permanent Official YouTube Live Embeds** using `youtube-nocookie.com/embed/live_stream?channel=UC...` rather than temporary video IDs.
- **Zero Login & Zero Backend**
  - Channel catalog lives in a clean, editable JSON file ([`src/data/channels.json`](src/data/channels.json)).
  - Theme (`dark` / `light`), Favorites, and last-watched channel persist automatically in `localStorage`.
- **Deep-Linking (`?channel=<id>`)**
  - Share or bookmark direct links such as `/?channel=9xm` or `/?channel=nasa-tv` to auto-select a channel on load.
- **TV Remote & Keyboard Friendly**
  - Spatial `↑` `↓` `←` `→` navigation across channel cards, `Enter` to play, `1`–`9` Quick Dial for your top 9 Favorites, `F` for fullscreen, `M` to mute, `/` to search, and `Escape` to reset.
- **Performance First (4 GB RAM Friendly)**
  - Conservative `hls.js` buffer limits (`maxBufferLength: 15`, `maxMaxBufferLength: 30`, `backBufferLength: 15`), clean `hls.destroy()` lifecycle on channel switch, and GPU-composited animations (`transform` / `opacity` only).
- **6 Organized Categories**
  - **News**, **Devotional & Spiritual**, **Music**, **Entertainment & Movies**, **Kids & Education**, and **Sports & Infotainment** — with instant search (by name or language), category filter pills, and a Favorites toggle.

---

## Keyboard & TV Remote Shortcuts

| Key | Action |
| :--- | :--- |
| `↑` `↓` `←` `→` | Navigate spatially across channel cards |
| `Enter` | Play the focused channel |
| `1` – `9` | Switch directly to Favorites #1–#9 (Quick Dial) |
| `F` | Toggle Fullscreen player |
| `M` | Toggle Mute / Unmute |
| `/` | Focus instant channel search |
| `Esc` | Clear search or exit Theater mode |

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ and `npm`

### Local Development

```bash
git clone https://github.com/Himanshu-Kr19/hstream.git
cd hstream
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Customizing Channels

Edit [`src/data/channels.json`](src/data/channels.json) to add, reorder, or remove channels. Each entry follows this schema:

```json
{
  "id": "9xm",
  "name": "9XM",
  "category": "Music",
  "language": "Hindi",
  "type": "hls",
  "sourceUrl": "https://wiselp.wiseplayout.com/9XM/master.m3u8",
  "logoText": "9XM",
  "accentColor": "#DB2777"
}
```

Supported categories:
- `News`
- `Devotional & Spiritual`
- `Music`
- `Entertainment & Movies`
- `Kids & Education`
- `Sports & Infotainment`

---

## Project Structure

```text
hstream/
├── docs/
│   └── screenshots/              # App screenshots used in README
├── src/
│   ├── components/
│   │   ├── CategoryTabs.tsx      # Category filter pills ("All" + 6 categories)
│   │   ├── ChannelBadge.tsx      # Typographic SVG-style channel icon badge
│   │   ├── ChannelCatalog.tsx    # Categorized grid & favorite hotkey badges
│   │   ├── Header.tsx            # Brand, instant search, Favorites pill, theme toggle
│   │   └── TheaterPlayer.tsx     # 16:9 HLS/YouTube player, LIVE indicator, retry UI
│   ├── data/
│   │   └── channels.json         # Editable starter channel catalog
│   ├── hooks/
│   │   ├── useKeyboardNav.ts     # Spatial arrow-key nav & 1-9/F/M hotkeys
│   │   └── useLocalStorage.ts    # Safe localStorage state persistence
│   ├── types/
│   │   └── channel.ts            # TypeScript interfaces & category constants
│   ├── utils/
│   │   └── streamHelpers.ts      # YouTube embed builder & ?channel=<id> sync
│   ├── App.tsx                   # Root application state & layout
│   ├── index.css                 # Tailwind CSS v4 + dark mode & GPU pulse animation
│   └── main.tsx
├── index.html
├── LICENSE
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## License

Licensed under the [MIT License](LICENSE).
