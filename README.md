# CodeAlpha Image Gallery

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Storage-IndexedDB%20%26%20localStorage-6366F1?style=for-the-badge" alt="IndexedDB and localStorage">
  <img src="https://img.shields.io/badge/CodeAlpha-Frontend%20Task%201-0F766E?style=for-the-badge" alt="CodeAlpha Task 1">
</p>

A responsive, glassmorphism-styled image gallery built with plain **HTML, CSS, and JavaScript** for **CodeAlpha Frontend Development Task 1**. It showcases 57 curated photographs across 8 categories with live search, favorites, an interactive lightbox viewer, slideshow playback, full-resolution downloads, and client-side image uploads saved locally in the browser.

---

## Preview

### Desktop Gallery
![CodeAlpha Image Gallery desktop view showing the sticky glassmorphism header, category filter pills with counts, and responsive photo grid](assets/preview-desktop.png)

### Interactive Lightbox Viewer
![CodeAlpha Image Gallery lightbox viewer displaying a full-size photograph with caption, photographer credit, controls, and thumbnail strip](assets/preview-lightbox.png)

### Mobile Layout
<p align="center">
  <img src="assets/preview-mobile.png" alt="CodeAlpha Image Gallery mobile responsive view" width="280">
</p>

---

## Features

- **Responsive CSS Grid Layout** — Automatically adapts from a multi-column desktop grid (`minmax(250px, 1fr)`, wider on 1500px+ displays) to 2 columns on mobile and 1 column on narrow screens (`<= 360px`).
- **Glassmorphism UI & Ambient Backdrop** — Sticky frosted-glass header with animated radial glow orbs and `prefers-reduced-motion` support.
- **Category Filters with Live Counts** — Filter across **All**, **Favorites**, **Gaming** (8), **Aesthetic** (8), **Nature** (11), **City** (4), **Travel** (7), **Sunsets** (7), **Animals** (7), **Abstract** (5), plus a dynamic **My Uploads** tab when custom images are added.
- **Real-Time Search** — Instantly filters visible images by title, category, or photographer name.
- **Persistent Favorites** — Toggle favorites from either the gallery card or the lightbox viewer; saved in `localStorage` (`gallery-favs`).
- **Full-Featured Lightbox Viewer** — Includes previous/next navigation, clickable thumbnail strip, touch-swipe gestures, click-to-zoom (`2×`), 3-second autoplay slideshow, focus trapping, and caption credits linking back to the source page.
- **Direct Image Downloads** — Save full-resolution photos from any card or inside the lightbox using CORS `fetch` + blob download, with a fallback that opens the full image if direct download is blocked.
- **Local Image Uploads (Drag & Drop)** — Upload multiple images via the **+ Add images** button or drag-and-drop anywhere on the page. Uploads persist in browser **IndexedDB** (`glass-gallery`) and can be removed individually from their card.
- **Offline Fallback Graphics** — Includes 9 local SVG illustrations in `images/` that display automatically if a remote photo fails to load.
- **Keyboard Accessibility** — Full keyboard navigation and focus indicators throughout the gallery and viewer.

---

## Keyboard Shortcuts

### Gallery Grid
| Key | Action |
| :--- | :--- |
| `Tab` | Move focus across header controls and image cards |
| `Enter` / `Space` | Open the focused image in the lightbox |

### Lightbox Viewer
| Key | Action |
| :--- | :--- |
| `←` / `→` | Previous / next image |
| `Space` | Play / pause 3-second slideshow |
| `F` | Toggle favorite for the current image |
| `D` | Download the current full-resolution image |
| `Esc` | Close the lightbox viewer |
| `Tab` / `Shift + Tab` | Cycle focus inside the viewer dialog |

---

## Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic layout, ARIA attributes, dialog landmark, file input |
| **CSS3** | CSS Grid, Flexbox, `backdrop-filter` glassmorphism, keyframe animations, responsive media queries, `prefers-reduced-motion` |
| **Vanilla JavaScript (ES6+)** | Filtering, search, lightbox state, touch gestures, `fetch` downloads, focus management |
| **IndexedDB** | Client-side persistence for user-uploaded image blobs |
| **localStorage** | Persistence for favorited image keys |
| **SVG** | Crisp inline UI icons and offline fallback artwork (`images/`) |

---

## Project Structure

```text
CodeAlpha_ImageGallery/
├── assets/
│   ├── preview-desktop.png    # Desktop gallery screenshot
│   ├── preview-lightbox.png   # Lightbox viewer screenshot
│   └── preview-mobile.png     # Mobile responsive screenshot
├── images/                    # Offline SVG fallback illustrations
│   ├── blocks.svg
│   ├── bridge.svg
│   ├── circles.svg
│   ├── forest.svg
│   ├── mountain.svg
│   ├── ocean.svg
│   ├── skyline.svg
│   ├── street.svg
│   └── waves.svg
├── .gitignore
├── index.html                 # Main page markup and lightbox dialog
├── script.js                  # Gallery data, filters, lightbox, downloads, IndexedDB
├── style.css                  # Glassmorphism theme, grid, lightbox & responsive CSS
└── README.md
```

---

## Getting Started

No build step, package manager, or backend server is required.

### 1. Clone the repository
```bash
git clone https://github.com/harshchandrawanshi045/CodeAlpha_ImageGallery.git
cd CodeAlpha_ImageGallery
```

### 2. Run the app
Open `index.html` directly in any modern web browser, **or** serve it locally for consistent `IndexedDB` and `localStorage` persistence:

```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

---

## Usage Guide

1. **Browse & Filter:** Click any category pill at the top to filter the gallery and view live image counts.
2. **Search:** Type a title, category, or photographer name into the **Search images** box.
3. **Favorite:** Click the heart icon on a card (or press `F` in the viewer). Switch to **Favorites** to view saved picks.
4. **View Fullscreen:** Click any card to open the lightbox. Click the image to toggle `2×` zoom, use the thumbnail strip or arrows to browse, or press `Space` to start a slideshow.
5. **Download:** Click the download arrow on a card or in the lightbox toolbar (or press `D`).
6. **Upload Your Own Photos:** Click **+ Add images** or drag and drop image files onto the page. Uploaded files appear under **My Uploads** and include a remove (`×`) button.

### Adding Built-in Images
- **Remote photos:** Add an entry to `unsplashList` or `pexelsList` in `script.js`.
- **Local files (e.g., Pixabay downloads):** Place image files inside `images/` and add an entry to the `local` array in `script.js` (Pixabay disallows hotlinking, so store those locally).

---

## Image Attribution

Built-in photos are sourced from [Unsplash](https://unsplash.com/license) and [Pexels](https://www.pexels.com/license/), both free to use under their respective licenses. Individual source links are shown inside the lightbox viewer.

**Unsplash photographers featured:** Sawyer Bergeron, Jacob Padilla, Nico Knaack, Luise and Nic, Ryan Fleischer, Hari Nandakumar, Logan Voss, Pawel Czerwinski, and Sufyan.

---

## Future Improvements

- Optional light/dark glass theme toggle
- Export/import favorites and metadata backups
- Sort controls (by title, category, or upload date)
- Masonry layout view toggle alongside the uniform `4:3` grid
- Drag-to-reorder custom uploads

---

## Author

**Harsh Chandrawanshi**  
GitHub: [@harshchandrawanshi045](https://github.com/harshchandrawanshi045)
