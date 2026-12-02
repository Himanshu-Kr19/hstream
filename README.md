# HStream

> A modern, lightweight, zero-login **Free Live TV** web application powered by **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **hls.js** — featuring a Netflix-style Home Screen, 73 free-to-air channels, and smooth playback on desktop browsers and low-end 4 GB RAM Linux TV boxes.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_HStream-0EA5E9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://himanshu-kr19.github.io/hstream/)

**Quick Access:** [Open Live Site (`himanshu-kr19.github.io/hstream`)](https://himanshu-kr19.github.io/hstream/)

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

### Creator Spotlight & 4-Column Footer
![HStream Creator Spotlight and Footer](docs/screenshots/creator-footer.png)

---

## Key Features

- **Netflix-Style Home Screen**
  - **Featured Live Now Carousel:** Large sliding spotlight tiles showcasing one flagship live channel from each of the 6 categories, with swipe/scroll-snap, arrow controls, category jump pills, and viewport-aware auto-advance.
  - **Horizontal Category Strips:** Scrollable preview strips for all 6 categories with a right-aligned **View All** button that opens the Live TV player alongside that category's full channel list.
- **73 Free-to-Air Live TV Channels**
  - **Public Free-to-Air HLS (`.m3u8`)** rendered via `hls.js` with native HTML5 `<video>` fallback.
  - **Permanent Official YouTube Live Embeds** using `https://www.youtube.com/embed/live_stream?channel=UC...` rather than temporary video IDs.
- **Zero Login, Zero Tracking & Zero Backend**
  - Channel catalog lives in a clean, editable JSON file ([`src/data/channels.json`](src/data/channels.json)).
  - Theme (`dark` / `light`), Favorites, and last-watched channel persist strictly in `localStorage`.
- **Deep-Linking (`?channel=<id>`)**
  - Share or bookmark direct links such as [`?channel=aaj-tak`](https://himanshu-kr19.github.io/hstream/?channel=aaj-tak) or [`?channel=b4u-music`](https://himanshu-kr19.github.io/hstream/?channel=b4u-music) to launch straight into the Live TV player.
- **TV Remote & Keyboard Friendly**
  - Spatial `↑` `↓` `←` `→` navigation across channel cards, `Enter` to play, `1`–`9` Quick Dial for your top 9 Favorites, `F` for fullscreen, `M` to mute, `/` to search, and `Escape` to reset.
- **Performance First (4 GB RAM Friendly)**
  - Conservative `hls.js` buffer limits (`maxBufferLength: 15`, `maxMaxBufferLength: 30`, `backBufferLength: 15`), clean `hls.destroy()` lifecycle on channel switch, and GPU-composited animations (`transform` / `opacity` only).
- **6 Organized Categories + Creator Spotlight & Footer**
  - **News (29)**, **Devotional & Spiritual (10)**, **Music (5)**, **Entertainment & Movies (19)**, **Kids & Education (6)**, and **Sports & Infotainment (4)** — plus a **Creator Spotlight** card with one-click **Share App** copy-to-clipboard toast and a 4-column responsive footer.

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
│   └── screenshots/                    # App screenshots used in README
│       ├── home-screen.png
│       ├── dark-mode.png
│       ├── light-mode.png
│       ├── channel-guide.png
│       └── creator-footer.png
├── src/
│   ├── components/
│   │   ├── CategorySpotlightRows.tsx   # Home horizontal category strips + View All
│   │   ├── CategoryTabs.tsx            # Category filter pills ("All" + 6 categories)
│   │   ├── ChannelBadge.tsx            # Typographic channel icon badge
│   │   ├── ChannelCatalog.tsx          # Categorized grid & favorite hotkey badges
│   │   ├── CreatorSpotlight.tsx        # Creator bio card, social links & Share App toast
│   │   ├── Footer.tsx                  # 4-column footer & Info modals
│   │   ├── Header.tsx                  # Brand, Home/Live TV nav, search, theme toggle
│   │   ├── HeroSpotlightCarousel.tsx   # Sliding featured category spotlight tiles
│   │   └── TheaterPlayer.tsx           # 16:9 HLS/YouTube player, LIVE indicator, retry UI
│   ├── data/
│   │   └── channels.json               # 73-channel Free Live TV catalog
│   ├── hooks/
│   │   ├── useKeyboardNav.ts           # Spatial arrow-key nav & 1-9/F/M hotkeys
│   │   └── useLocalStorage.ts          # Safe localStorage state persistence
│   ├── types/
│   │   └── channel.ts                  # TypeScript interfaces & category constants
│   ├── utils/
│   │   └── streamHelpers.ts            # YouTube embed builder & ?channel=<id> sync
│   ├── App.tsx                         # Root application state (Home & Watch views)
│   ├── index.css                       # Tailwind CSS v4 + dark mode & GPU pulse animation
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
