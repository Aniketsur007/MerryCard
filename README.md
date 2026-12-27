# 🎄 MerryCard

**Make this Christmas a little more personal.** MerryCard is a free web app for designing, personalising and downloading Christmas cards, with no sign-up.

### 🔗 [Live demo: merrycard-studio.pages.dev](https://merrycard-studio.pages.dev/)

[![MerryCard home page](MerryCard-readme/screenshots/home.png)](https://merrycard-studio.pages.dev/)

## ✨ Features

- **31 card designs** in Classic, Modern, Minimal and Festive categories
- **Live editor** for the heading, main message, personal note and signature
- **Custom styling** for background, text and accent colours, and main message size
- **PNG download** of the finished card
- **Festive touches** including falling snow, string lights and optional background music
- **Responsive layout** with a mobile menu

## 📸 Screenshots

| Design gallery | Card editor |
| --- | --- |
| ![Design gallery](MerryCard-readme/screenshots/gallery.png) | ![Card editor](MerryCard-readme/screenshots/editor.png) |

## 🚀 How it works

1. **Choose a design** from the gallery.
2. **Make it personal** with your own words and colours.
3. **Download and share** the card as a PNG.

## 🛠️ Built with

- HTML5, CSS3 and vanilla JavaScript (no framework, no build step)
- [html2canvas](https://html2canvas.hertzen.com/) for PNG export
- Google Fonts: DM Sans and Playfair Display
- Hosted on Cloudflare Pages

## 💻 Run locally

```bash
git clone https://github.com/Aniketsur007/MerryCard.git
cd MerryCard/merrycard
python -m http.server 8000
```

Then open <http://localhost:8000>. An internet connection is needed for the fonts and PNG export.

## 📁 Project structure

```
merrycard/
├── index.html      # Home page
├── gallery.html    # Design gallery
├── editor.html     # Card editor
├── support.html    # Support page
├── css/            # Stylesheets
├── js/             # Templates, gallery, editor and music logic
└── assets/music/   # Background track
```

## ☕ Support

If MerryCard made your season a little brighter, you can [buy me a coffee](https://buymeacoffee.com/aniketsur). It's entirely optional.

## 👤 Author

**Aniket Sur**: [Portfolio](https://aniketsur.netlify.app) · [GitHub](https://github.com/Aniketsur007) · [LinkedIn](https://www.linkedin.com/in/aniket-sur/)