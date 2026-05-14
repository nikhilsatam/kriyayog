# MJKYP — Digital Sanctuary · WordPress + Elementor

Two installable packages, designed to work together but each usable independently.

```
/app/wordpress-theme/
├── mjkyp.zip                          ← Theme  (upload via Appearance → Themes → Add New → Upload)
├── mjkyp-elementor-widgets.zip        ← Plugin (upload via Plugins → Add New → Upload Plugin)
├── mjkyp/                             ← Source folder for the theme
└── mjkyp-elementor-widgets/           ← Source folder for the plugin
```

## 1 · Install on WordPress

**Pre-reqs:** WordPress 6.0+, PHP 7.4+, Elementor (free) ≥ 3.21. Elementor Pro is optional but unlocks full Theme Builder (custom header/footer/single/archive).

1. **Theme** — *Dashboard → Appearance → Themes → Add New → Upload Theme* → choose `mjkyp.zip` → **Install** → **Activate**.
2. **Plugin** — *Dashboard → Plugins → Add New → Upload Plugin* → choose `mjkyp-elementor-widgets.zip` → **Install Now** → **Activate**.
3. *Appearance → Menus* — create a "Primary Menu" and a "Footer Menu" and assign them.
4. *Appearance → Customize → Site Identity* — upload your MJKYP logo (the lotus mandala). It replaces the default lotus brand mark.

## 2 · Build pages with Elementor

For any page that should host MJKYP widgets, set the page template to **MJKYP — Elementor Canvas** (no header/footer wrapper) or **MJKYP — Full Width** (with header/footer).

Open the page in Elementor and look for the **MJKYP — Sanctuary** widget category:

| Widget | What it gives you |
|---|---|
| **Lotus Divider** | Saffron gradient line + lotus + optional label |
| **Cinematic Hero** | Two-column hero: kicker, italic headline, lede, two CTAs, framed portrait with glow halo, "Live Satsang" pill, lotus badge |
| **Saturday Countdown** | Live countdown to the next Saturday at any IST time (default **5:30 PM IST** → 12:00 UTC) — auto-recomputes weekly |
| **Mission Band** | Two-column: editorial heading + numbered mission tiles |
| **Spiritual Paths Grid** | 4-up image cards with Sanskrit + title + blurb |
| **Satsang Carousel** | Full-bleed auto-rotating slides with eyebrow + title + CTA |
| **Quote Rotator** | Dark band, italic serif quotes that rotate |
| **Testimonials** | 3-up card grid for sangha voices |

Every widget exposes editable fields (titles, images, lists/repeaters, URLs, intervals) in the Elementor panel.

## 3 · Theme Builder (Elementor Pro)

If you have Elementor Pro: *Templates → Theme Builder* and build **Header**, **Footer**, **Single Post**, **Archive** templates. The theme registers all core Elementor locations, so your templates will replace the built-in PHP fallbacks automatically.

## 4 · Branding & fonts

- Palette: cream `#FAF5EB`, saffron `#d2391a`, gold `#FFCF00`, ink `#1B1410`. Override in the Elementor Site Settings → Global Colors if desired.
- Fonts auto-loaded from Google: **Cormorant Garamond** (display), **Inter** (body), **Tiro Devanagari Sanskrit** (Sanskrit accents), **Caveat** (handwriting accents).

## 5 · Standalone

The **plugin works on any theme** that supports Elementor — its widgets carry their own CSS (`assets/css/widgets.css`) and JS (`assets/js/widgets.js`) so they look right anywhere.

The **theme works without the plugin** — it ships a graceful fallback header, footer, post grid, and archive views.

## 6 · Verified

All 22 PHP files pass `php -l` syntax check.
