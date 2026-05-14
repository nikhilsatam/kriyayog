# MJKYP — Demo Content

This folder seeds a freshly-installed MJKYP site with pages, posts, menus, and an Elementor template for the home page so you can see the theme in motion in under five minutes.

```
/app/wordpress-theme/demo-content/
├── mjkyp-demo-content.xml                       ← import this first (Tools → Import)
└── elementor-templates/
    ├── 01-home.json                              ← import via Templates → Saved Templates → Import
    └── 02-community-cta-section.json             ← optional reusable section
```

## What it includes

**Pages** (20)
- **Home** — set to *MJKYP — Elementor Canvas* template, ready for `01-home.json`
- **About** + 7 child pages: Mahavatar Babaji, Abhijitnath Dada, MJKYP, Kriya Yoga, Sampradaya, Nath Sampraday, Varkari Sampraday
- **For Sadhak** — long-form knowledge base content
- **Events** + 4 children: Saturday Live Satsang (5:30 PM IST), New Sadhak Registration, Palampur Retreat 2026, Guru Purnima
- **Blog** — (assign as Posts page under *Settings → Reading*)
- **Contact**

**Posts** (6) under categories Practice, Reflections, Lineage, Sadhana

**Menus** (2)
- *MJKYP Primary* — Home, About (with submenu of 3 about pages), For Sadhak, Events, Blog, Contact
- *MJKYP Footer* — About, For Sadhak, Events, Blog, Contact

## Install sequence

### 1. Install theme & plugin (if not already)

- *Appearance → Themes → Add New → Upload* → `mjkyp.zip` → Activate
- *Plugins → Add New → Upload* → `mjkyp-elementor-widgets.zip` → Activate
- Install & activate **Elementor** if you haven't already

### 2. Import demo content (XML)

*Tools → Import → WordPress*. Click **Install Now** if the importer isn't installed, then **Run Importer**.

- Upload `mjkyp-demo-content.xml`
- Assign all content to your admin user (or any user)
- Check **Download and import file attachments** if you also want to grab any media (none in this XML — images are linked from CDNs)

### 3. Set reading & menus

- *Settings → Reading* → **A static page**
  - Front page: **Home**
  - Posts page: **Blog**
- *Appearance → Menus* → select **MJKYP Primary**, assign to **Primary Menu** location; select **MJKYP Footer**, assign to **Footer Menu** location

### 4. Apply the home page Elementor template

Option A — **Via the Elementor editor on the page** (recommended):
1. Edit the **Home** page
2. Click **Edit with Elementor**
3. Click the folder icon (📁) in the editor to open the Template Library
4. Switch to the **My Templates** tab → **Import Templates** → upload `01-home.json`
5. Click **Insert** on the imported "MJKYP — Home" template
6. **Publish**

Option B — **Via Saved Templates**:
1. *Templates → Saved Templates → Import Templates* → upload `01-home.json`
2. Edit the Home page in Elementor → Template Library → My Templates → Insert

### 5. (Optional) Drop the Community CTA section

The `02-community-cta-section.json` is a reusable Elementor section. Import it the same way and Insert it on any page where you want a centred “Begin” call-to-action.

## Branding tweaks after import

- *Appearance → Customize → Site Identity* → upload your Mahavatar Jyoti Kriya Yog Parivar logo (the lotus mandala)
- *Site Identity* → set Site Title and Tagline (footer + fallback header pull from here)
- Edit the **Saturday Countdown** widget on the Home page if you want a different IST time (defaults to **5:30 PM IST**)
- Edit the **Hero** widget's portrait image to your own upload from the media library (currently links to the Dada+Babaji painting URL you supplied)

## Notes

- All image URLs in `01-home.json` point to Unsplash CDN + your supplied Dada portrait URL. They will render directly without re-uploading. To make them part of your media library, replace each via the Elementor media picker.
- All Elementor widget IDs in `01-home.json` use the `mjkyp_*` widget types from the **MJKYP — Elementor Widgets** plugin. If the plugin is not active, the sections will appear empty.
- The XML uses placeholder dates (May–June 2025). You can bulk-edit dates later via *Posts → Quick Edit*.
