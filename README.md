# Sakura Archive

**A tribute to classic anime.**

[Live Demo](https://1227279884-cloud.github.io/SakuraArchive/) &nbsp;|&nbsp; [Repository](https://github.com/1227279884-cloud/SakuraArchive)

---

## About the Project

Sakura Archive is a single-page website that introduces six legendary anime series with their official posters and banners. It also loads **live top-rated anime** from a real API. The whole site is in English and was built as a class assignment.

## Features

- **Hall of Fame** — six classics: Cowboy Bebop, Naruto, Spirited Away, Fullmetal Alchemist: Brotherhood, Sailor Moon, Dragon Ball
- **Live Top Rated** — real data fetched from the AniList API, with a button to load the next batch
- **Legacy timeline** — how anime grew from the 1960s to today
- **Further Reading** — external resource links
- **Offline-ready** — official artwork is embedded in the file, so images always show

## Technologies

| Technology | Used for |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Responsive layout and dark anime theme |
| JavaScript (ES6+) | Card rendering, events, and API calls |
| AniList GraphQL API | Live anime data via `fetch()` |

## Project Structure

```
SakuraArchive/
├── index.html   Page structure + styles; loads script.js
└── script.js    Data, card builder, API call, and button events
```

Both files must stay in the **same folder**. `index.html` loads `script.js` with `<script src="script.js">`.

## How to Run

1. Download both `index.html` and `script.js` into one folder.
2. Double-click `index.html` to open it in a browser.
3. That's it — no server, no installation, no internet needed for the images.

Or just visit the [Live Demo](https://1227279884-cloud.github.io/SakuraArchive/).

## The Three Assignment Requirements

1. **HTML** — semantic tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
2. **Hyperlinks** — three kinds: in-page anchors (`#home`, `#hall`), external links (Wikipedia, AniList, MyAnimeList) opened in a new tab, and detail links generated from API data.
3. **API** — `fetch()` sends a POST request to the AniList GraphQL endpoint, turns the JSON response into anime cards, and falls back to local sample data if the network is unavailable.

## Credits

Anime titles, artwork, and scores come from [AniList](https://anilist.co). This project is for educational demonstration only.
