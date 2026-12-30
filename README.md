# CodeAlpha_ImageGallery
Responsive glassmorphism image gallery built with HTML, CSS and JavaScript (CodeAlpha Frontend Task 1).

Features
- Responsive grid, hover zoom + sliding captions, smooth transitions
- Category filters (with counts), search, favourites
- Lightbox: next/prev, thumbnail strip, swipe, click-to-zoom, slideshow, download
- Keyboard: arrows, Esc, F (favourite), Space (slideshow)
- Add your own images (button, multi-select or drag & drop). They are saved in your browser; use x on a card to remove one.

Run: open index.html in a browser. To add built-in images, put files in images/ and add a line to the `images` array in script.js.

Photos: all from Unsplash (https://unsplash.com/license, free for personal and commercial use). Photographers: Sawyer Bergeron, Jacob Padilla, Nico Knaack, Luise and Nic, Ryan Fleischer, Hari Nandakumar, Logan Voss, Pawel Czerwinski, Sufyan. The images/ folder holds offline fallbacks shown if a photo cannot load.

More photos: Pexels (https://www.pexels.com/license/) is also free to use. Pixabay forbids hotlinking, so download Pixabay photos into images/ and add them to the `local` list in script.js.

Download: the download button (and D key) in the viewer, or the arrow icon on each card, saves the full-size photo as a file. If a browser blocks the direct save it opens the full image so you can long-press to save.
