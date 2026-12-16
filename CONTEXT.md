# CONTEXT.md — Hotel Marina Copán Website

> **Purpose:** High-precision architectural map for AI agents. Read this file first before searching or editing to locate exact files, line ranges, IDs, functions, and coupling rules without wasting tokens.

---

## 1. Stack & Architecture

- **Type:** 100% static multi-page website (no bundler, no framework, no backend).
- **Styling:** Tailwind CSS v3 via CDN (`https://cdn.tailwindcss.com` with inline `tailwind.config` in each HTML `<head>`) + custom master stylesheet [`css/styles.css`](css/styles.css).
- **Icons:** Lucide Icons via CDN (`https://unpkg.com/lucide@latest`), initialized with `lucide.createIcons()`.
- **Fonts:** Google Fonts (`Playfair Display`, `Cormorant Garamond`, `Inter`) imported in [`css/styles.css`](css/styles.css#L5).
- **Scripting:** Vanilla ES6+ JavaScript loaded in strict order:
  1. `js/i18n.js` (must load **before** `js/app.js` so `window.HMC_I18N` exists)
  2. `js/app.js`
- **Routing:** Dual static support for both clean URLs (`/reservar` → `reservar/index.html`) and local `file://` opening (`reservar.html`).

---

## 2. File & Directory Map

| File / Directory | Lines | Role |
|---|---:|---|
| `index.html` | 1,590 | Main landing page (Hero, History, 54 Rooms, Gastronomy, Convention Center, Experiences, Testimonials, Footer, Modals). |
| `reservar.html` | 520 | Dedicated ZugaTech booking engine page (root-relative paths for `file://` or `/reservar.html`). |
| `reservar/index.html` | 520 | Clean-URL `/reservar` mirror of `reservar.html` (identical markup, uses `../` relative paths). **Must stay synced with `reservar.html`.** |
| `js/i18n.js` | 667 | Bilingual ES/EN engine, browser language auto-detection, metadata updater, static DOM & toggle controller. |
| `js/app.js` | ~2,380 | Interactive UI engine: video, weather, crossfade, lightbox, navbar, menu, rooms data/filters/modals, WhatsApp forms, legal modals. |
| `css/styles.css` | ~990 | Design tokens, `.nav-accent`, `.lang-switch-modern`, crossfade, lightbox, bento cards, filter pills, mobile breakpoints. |
| `assets/logos/` | — | `isotipo.png`, `logo horizontal.png`. |
| `assets/fotografias/` | — | **Active production WebP photos** (`areas-comunes/`, `habitaciones/{coloniales,premium,suite-familiar,suite-nupcial,suite-presidencial,suites-ejecutivas}`). |
| `assets/photos/` | — | Legacy/original source folder (`HABITACIONES_FOTOS/`). Do not reference in new UI; use `assets/fotografias/` WebP assets. |
| `assets/hero-poster.webp` & `hero-video.webm` | — | Hero background video and poster. |

---

## 3. Page Structure & Exact Line Ranges

### `index.html`
| Section | Lines | Key IDs / Hooks |
|---|---:|---|
| `<head>` & Tailwind Config | 1–50 | Inline `tailwind.config` (`brand.primary: '#A81C53'`, `brand.gold: '#B8966C'`, `brand.cacao: '#161413'`, `brand.pearl: '#F8F9FA'`). |
| Navbar | 63–120 | `#main-nav`, `#menu-trigger-btn`, `#nav-logo-light`, `#nav-logo-dark`, `#lang-toggle-container`, `#reservas` links. |
| Fullscreen Menu Overlay | 149–262 | `#fullscreen-menu-overlay`, `#fullscreen-menu-close`, `.fullscreen-nav-link`. |
| Hero Section | 268–315 | `#hero-bg-video`, `#weather-widget` (`#weather-temp`, `#weather-icon`), `#reservas` CTA button (`Consultar Disponibilidad` → `/reservar`). |
| `#historia` (History & Mosaic) | 321–550 | 3-col metrics (`1948`, `54`, `1,219 m²`), 4-frame crossfade/lightbox mosaic (`.crossfade-frame`, `data-lightbox-gallery`). |
| `#habitaciones` (54 Rooms) | 556–618 | Filter tabs (`.filter-tab-btn`, `#filter-pill`), dynamic grid `#rooms-grid`, corporate blocks CTA. |
| `#gastronomia` (Dining & Cafe) | 624–777 | `#open-menu-modal-btn` (Linktree popup), `#reserve-table-wa-btn` (WhatsApp `+50494078165`). |
| `#convenciones` (MICE) | 780–1000 | `#event-quote-form` (`#selected-event-label`, `#custom-event-trigger`, `#custom-event-panel`, `#event-pax`, `#event-date`, `#event-organizer`, `#event-email`, `#event-whatsapp`). |
| `#experiencias` (Carousel) | 1006–1242 | `#experiences-track`, `#prev-experience-btn`, `#next-experience-btn`, `#experiences-progress-thumb`, `.experience-card` (`onclick="openConciergeModal(...)"`). |
| `#testimonios` (Reviews) | 1248–1412 | `#testimonials-track`, `#prev-testimonial-btn`, `#next-testimonial-btn`, `.tilt-card`. |
| `<footer>` | 1418–1564 | Contact (`+504 9979-8531`, `ventas@hotelmarinacopan.com`), newsletter form, legal buttons (`openLegalModal('terminos'|'privacidad'|'sostenibilidad')`). |
| Modals, Toasts & Scripts | 1570–1590 | `#modal-backdrop`, `#room-detail-modal`, `#legal-modal`, `#toast-container`, `js/i18n.js`, `js/app.js`. |

### `reservar.html` & `reservar/index.html`
| Section | Lines | Key IDs / Hooks |
|---|---:|---|
| `<head>` & Iframe CSS | 1–76 | `.booking-engine-wrapper`, `.booking-iframe-container`, `#booking-iframe`. |
| Accent Navbar | 81–125 | `#main-nav` with `data-nav-theme="accent"` and class `.nav-accent` (`#A81C53` background). |
| Fullscreen Menu | 135–228 | Links back to `index.html#...` (or `../index.html#...` in `reservar/index.html`). |
| Booking Engine Main | 234–327 | `#iframe-loader` (`#A81C53` spinner), `#booking-iframe` (`https://booking-zugacloud.zugatech.com/?Cliente=marinacopan`), backup external links. |
| Footer & Modals | 333–458 | Same contact/legal modals as `index.html`. |
| Inline Iframe Loader Script | 461–517 | Forwards query params (except `cliente`), hides `#iframe-loader` on `load` (3.5s fallback), `adjustIframeHeight()` (`560px` min mobile / `750px` desktop). |

---

## 4. JavaScript Map (`js/app.js`)

| Component / Feature | Lines | Key Symbols & Notes |
|---|---:|---|
| State & i18n Helpers | 1–65 | `i18n(key, fallback)`, `getLang()`, `bookingDateState`, `guestState`, `selectedRoomType`, `selectedEventType`, `lightboxState`. |
| Lifecycle Init | 69–90 | `DOMContentLoaded` calls all `init*()` functions. |
| Hero Video & Weather | 92–143 | `initHeroVideo()`, `initWeatherWidget()` (Open-Meteo API for `14.8389, -89.1558`, fallback `26°C`). |
| Crossfade Engine | 246–283 | `initGlobalCrossfade()` cycles `.crossfade-layer` inside `.crossfade-frame`. |
| Global Lightbox | 285–463 | `initGlobalLightbox()`, `window.openLightbox(images, startIndex, title)`, `renderLightboxDOM()` (injects `#global-lightbox-overlay`). |
| Navbar & Fullscreen Menu | 465–571 | `initNavbar()` (**skips scroll transparency if `data-nav-theme="accent"` or `.nav-accent`**), `initFullscreenMenu()`. |
| Legacy Booking Form Helpers | 573–1162 | `initCustomCalendar()`, `initCustomDropdowns()` (also handles `#custom-event-trigger` & `#custom-event-panel`!), `initGuestPopover()`, `initBookingBar()`. Calendar/guest popovers guard-return if DOM elements are absent (since hero form was replaced by CTA button). |
| Rooms Data & Rendering | 1164–1589 | `roomsData` (6 room types totaling 54 rooms, **no prices displayed**; each has `en: { ... }` translations), `getLocalizedRoom()`, `window.openRoomLightbox()`, `initRoomFilters()` (re-renders on `hmc:languageChanged`). |
| Experiences & Concierge | 1591–1704 | `initExperiencesCarousel()`, `conciergeTopicsEn`, `window.openConciergeModal(topic)`, `window.handleConciergeSubmit()`. |
| Modals & Room Details | 1706–1987 | `initModals()`, `closeAllModals()`, `window.openRoomModal(roomId)`, `window.openBookingFromRoom()` (redirects to `/reservar` or `reservar.html` on `file://`). |
| Gastronomy Linktree Popup | 1988–2046 | `initGastronomyMenu()`, `window.openMenuModal()` (opens `https://linktr.ee/hmcopan` in a centered `window.open` popup, falls back to `_blank`). |
| Event Quote → WhatsApp | 2048–2075 | `initEventQuoteForm()` builds localized ES/EN WhatsApp message and opens `https://wa.me/50499798531?text=...`. |
| Testimonials, Tilt, Scroll, Parallax, Toast | 2077–2229 | `initTestimonials()`, `init3DTilt()`, `initScrollAnimations()`, `initParallaxEffects()`, `showToast()`, `window.scrollToSection()`. |
| Legal Modals | 2231–2486 | `legalModalData` (ES) & `legalModalDataEn` (EN) for `terminos`, `privacidad`, `sostenibilidad`; `window.openLegalModal(type)`, `window.closeLegalModal()`. |

---

## 5. Bilingual i18n Engine (`js/i18n.js`)

- **Auto-detection (`detectInitialLanguage()`, lines 10–21):**
  1. Reads `localStorage.getItem('hmc_lang')` (`'es'` or `'en'`).
  2. If unset, reads `navigator.language || navigator.userLanguage`: starts with `'es'` → `'es'`, otherwise → `'en'`.
- **Supported HTML Attributes (`applyStaticTranslations()`, lines 562–614):**
  - `data-i18n="key"` → sets `el.textContent`
  - `data-i18n-html="key"` → sets `el.innerHTML` (for `<strong>`, `<em>`, `<br>`)
  - `data-i18n-placeholder="key"` → sets `placeholder`
  - `data-i18n-aria="key"` → sets `aria-label`
  - `data-i18n-title="key"` → sets `title`
  - `data-i18n-lightbox-title="key"` → sets `data-lightbox-title`
- **Metadata (`updateMetadata()`, lines 524–547):** Automatically updates `document.documentElement.lang`, `document.title`, `meta[name="description"]`, and `og:title`/`og:description` for both Home and `/reservar`.
- **Dynamic Updates:** Changing language via `#lang-toggle-container` dispatches `window` custom event `hmc:languageChanged` with `{ detail: { lang } }`.
- **Rule when adding/editing text:** Every new visible string in HTML must have a `data-i18n*` attribute and matching keys in **both** `translations.es` and `translations.en` in `js/i18n.js`. Dynamic JS strings must use `i18n('key', 'fallback')` or `getLang() === 'en'`.

---

## 6. External Integrations & Official Contact Data

| Item | Value / Endpoint | Location |
|---|---|---|
| Booking Engine (Iframe) | `https://booking-zugacloud.zugatech.com/?Cliente=marinacopan` | `reservar.html`, `reservar/index.html` |
| Gastronomy Menu (Popup) | `https://linktr.ee/hmcopan` (**Note:** sends `X-Frame-Options: SAMEORIGIN`, so **never** embed in an `<iframe>`; use `window.open` popup). | `js/app.js` (`openMenuModal`) |
| Table Reservation WhatsApp | `+50494078165` (`https://wa.me/50494078165?text=...`) | `index.html#reserve-table-wa-btn`, `js/i18n.js` |
| Hotel & Events WhatsApp / Phone | `+504 9979-8531` (`https://wa.me/50499798531?text=...`) | `index.html`, `reservar.html`, `reservar/index.html`, `js/app.js` (`initEventQuoteForm`) |
| Official Email | `ventas@hotelmarinacopan.com` | Fullscreen menu, footer text, and footer mailto icon in all 3 HTML files |
| Weather API | `https://api.open-meteo.com/v1/forecast?latitude=14.8389&longitude=-89.1558&current_weather=true` | `js/app.js` (`initWeatherWidget`) |

---

## 7. CSS & Mobile Responsiveness Rules (`css/styles.css`)

- **Brand Palette (`:root`, lines 7–29):** `--color-primary: #A81C53`, `--color-primary-vibrant: #D81B60`, `--color-primary-dark: #871440`, `--color-gold: #B8966C`, `--color-cacao-dark: #161413`.
- **Global Overflow Guard (lines 31–46):** `html, body { overflow-x: hidden; max-width: 100%; }`.
- **Navbar States:**
  - Transparent over hero (`index.html` top)
  - `.glass-nav-scrolled` (`index.html` on `scrollY > 40`, handled by `initNavbar()`)
  - `.nav-accent` (`reservar.html` & `reservar/index.html` permanent `#A81C53` header)
- **Language Switcher (`.lang-switch-modern`, lines 62–183):** Uses CSS Grid (`1fr 1fr`) + spring sliding `.lang-switch-indicator` controlled solely by `[data-active-lang="es"|"en"]` and `.is-active`. Adapts automatically to transparent, `.glass-nav-scrolled`, and `.nav-accent`. **Do not** toggle Tailwind `bg-*` classes on `#lang-toggle-container` in JS.
- **Mobile Breakpoints:**
  - Navbar uses `flex items-center justify-between md:grid md:grid-cols-3`, hides `#menu-trigger-text` on `<640px`, caps logo at `max-w-[135px]`.
  - `.filter-tabs-wrapper` scrolls horizontally (`max-width: 100%; overflow-x: auto`) with `white-space: nowrap; flex-shrink: 0` on `.filter-tab-btn`.
  - `.experience-card` is `width: 82vw; height: 390px` on mobile (`380px x 480px` on `sm+`).
  - Testimonial cards use `min-w-[84vw] sm:min-w-[360px]`.

---

## 8. Critical Coupling & Invariants (Do Not Break)

1. **`reservar.html` ↔ `reservar/index.html` Sync:** Any edit to `reservar.html` must be mirrored to `reservar/index.html` with `../` prefixed on `assets/`, `css/`, `js/`, and `index.html` links.
2. **No Room Prices:** Do not render `room.price` or `room.currency` on room cards or room modals (intentionally removed per client request).
3. **`initCustomDropdowns()` Shared Logic:** `initCustomDropdowns()` in `js/app.js` handles **both** the removed hero room dropdown (guarded) and the active Convention Center event-type dropdown (`#custom-event-trigger`, `#custom-event-panel`, `.event-option-item`, `#selected-event-label`). Do not delete `initCustomDropdowns()`.
4. **Navbar Accent Guard:** `initNavbar()` checks `data-nav-theme="accent"` / `.nav-accent` and returns early. Keep this guard so `/reservar` never turns transparent on scroll.
5. **Fullscreen Menu & Modals Z-Index:** `#fullscreen-menu-overlay` (`z-[100]`), `#global-lightbox-overlay` (`z-[110]`), `#modal-backdrop` (`z-50`), `#main-nav` (`z-50`).

---

## 9. Quick "Where to Edit" Lookup

| If you need to change… | Go directly to… |
|---|---|
| Text / translations / page `<title>` & `<meta>` | `js/i18n.js` (`translations.es` & `translations.en`) + HTML `data-i18n*` attribute |
| Room details, photos, amenities, or filters | `js/app.js` → `roomsData` (lines 1166–1392) & `initRoomFilters` (lines 1468–1589) |
| Room card / modal layout | `js/app.js` → `renderRooms` (lines 1481–1562) & `openRoomModal` (lines 1732–1844) |
| Hero CTA or section layout | `index.html` → lines 268–315 |
| Gastronomy Linktree URL or table WhatsApp | `js/app.js` → `openMenuModal` (line 1999) / `index.html` (`#reserve-table-wa-btn`) & `js/i18n.js` (line 605) |
| Convention event form / WhatsApp message | `index.html` (lines 853–955) & `js/app.js` → `initEventQuoteForm` (lines 2051–2075) |
| Legal / Terms / Privacy / Sustainability modals | `js/app.js` → `legalModalData` & `legalModalDataEn` (lines 2233–2406) |
| Booking iframe page (`/reservar`) | `reservar.html` (then sync `reservar/index.html`) |
| Language switch / mobile / theme CSS | `css/styles.css` |

