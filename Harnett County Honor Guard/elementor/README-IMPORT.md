# Harnett County Honor Guard — Elementor Setup

Seven importable Elementor templates plus one stylesheet and one script. Follow the steps in order; the whole thing takes about 20 minutes.

## What's in this folder

| File | What it is |
|---|---|
| `hchg-01-home.json` | Home page template |
| `hchg-02-ceremonial-detail.json` | Ceremonial Detail (was `services.html`) |
| `hchg-03-our-legacy.json` | Our Legacy (was `history.html`) |
| `hchg-04-request-honors.json` | Request Honors (was `request.html`) |
| `hchg-05-contact.json` | Contact page |
| `hchg-header.json` | Header only — for Theme Builder, optional |
| `hchg-footer.json` | Footer only — for Theme Builder, optional |
| `hchg-global.css` | The whole design system. **Required.** |
| `hchg-global.js` | Sticky header, mobile nav, theme toggle, tilt cards, count-up. **Required.** |

The five page templates already include the header and footer inline, so they work on Elementor **Free**. If you have Elementor Pro, see step 6 for the cleaner Theme Builder route.

---

## Step 1 — Upload the images

Upload these five files from the `img/` folder to **Media ▸ Add New**:

`hero.jpg` · `flag-fold.jpg` · `ceremony.jpg` · `badge-ref.jpg` · `texture.jpg`

After uploading, click each one and copy its **File URL**. It will look like
`https://yoursite.com/wp-content/uploads/2026/08/hero.jpg`.

The templates reference images at `https://REPLACE-WITH-YOUR-SITE.com/wp-content/uploads/hchg/`. You have two ways to fix that:

- **Easy:** import first, then in the Elementor editor click each image and re-pick it from your Media Library. There are 5 images total across all pages.
- **Faster:** before importing, open each `.json` in a text editor and Find & Replace `https://REPLACE-WITH-YOUR-SITE.com/wp-content/uploads/hchg/` with your actual uploads URL (e.g. `https://yoursite.com/wp-content/uploads/2026/08/`).

## Step 2 — Add the stylesheet

Open `hchg-global.css`, copy everything, and paste into:

**Appearance ▸ Customize ▸ Additional CSS** → Publish

(If you have Elementor Pro you can use **Elementor ▸ Site Settings ▸ Custom CSS** instead.)

This one file carries the fonts, the gold/obsidian palette, the light/dark themes, and every visual treatment. Without it the pages will look unstyled.

## Step 3 — Add the script

Install the free **WPCode** plugin (or Code Snippets), then:

**Code Snippets ▸ Add Snippet ▸ Add Your Custom Code** → choose **JavaScript Snippet** → paste all of `hchg-global.js` → set Location to **Site Wide Footer** → Activate.

This drives the sticky header, mobile menu, dark/light toggle, scroll reveals, 3D tilt on the capability cards, and the counting stat numbers.

## Step 4 — Import the templates

**Templates ▸ Saved Templates ▸ Import Templates** → upload all five page `.json` files at once.

## Step 5 — Build the pages

For each page:

1. **Pages ▸ Add New** — title it (Home, Ceremonial Detail, Our Legacy, Request Honors, Contact)
2. Click **Edit with Elementor**
3. Click the grey folder icon in the canvas → **My Templates** tab → **Insert** the matching template
4. Choose **Yes** if asked to apply the page settings (this sets the dark canvas layout)
5. **Publish**

Then set permalinks so the navigation links resolve. The templates link to:

| Page | Required slug |
|---|---|
| Home | set as static front page (Settings ▸ Reading) |
| Ceremonial Detail | `ceremonial-detail` |
| Our Legacy | `our-legacy` |
| Request Honors | `request-honors` |
| Contact | `contact` |

If you prefer different slugs, update the links in the header HTML widget and the footer link lists.

## Step 6 — (Elementor Pro only) Move the header & footer to Theme Builder

Cleaner, because you then edit the nav in one place instead of five.

1. Import `hchg-header.json` and `hchg-footer.json`
2. **Templates ▸ Theme Builder ▸ Header ▸ Add New** → insert `HCHG Header` → set Display Conditions to **Entire Site**
3. Same for Footer
4. On each page, delete the inline header section (top) and footer section (bottom)
5. Change each page's layout from **Elementor Canvas** to **Elementor Full Width** (page settings gear ▸ Page Layout) so the theme-builder header/footer render

---

## Editing notes

**Navigation** lives in an HTML widget at the top of each page. Click it and edit the `<a href="...">Label</a>` lines — the comment block marks where to look. Nothing else in that widget needs touching.

**Capability cards** are real Elementor columns. The card box, gold hover glow, and 3D tilt come from the `hchg-card` CSS class on the column. To add a seventh card, duplicate an existing column — the class comes with it. Only the number badge and icon live in a small HTML widget; the title and body are normal Heading and Text widgets.

**Timeline entries** on Our Legacy are Text widgets with the class `hchg-tl-item`. Duplicate one and edit the year, heading, and paragraph in the visual editor. The gold dot and connecting line are automatic.

**Stat numbers** on Home are HTML widgets. To change a figure, edit `data-count="400"` and `data-suffix="+"`. The count-up animation reads those attributes.

**Buttons** use Elementor's Button widget. The gold gradient comes from the class `hchg-btn-gold`; the outlined style from `hchg-btn-ghost`. Both are set under Advanced ▸ CSS Classes.

---

## The request form

The Request Honors page ships a **styled but non-sending** form inside an HTML widget. It looks correct and shows a confirmation message, but it does not deliver email. Replace it before going live:

1. Install **Contact Form 7**, **WPForms Lite**, or **Fluent Forms** (all free)
2. Build a form with these fields: Requesting Party, Agency / Department, Email, Phone, Type of Honors (dropdown), Date of Ceremony, Location, Details of the Request
3. In Elementor, replace the HTML widget's contents with the plugin's shortcode, or swap in the plugin's own widget

The stylesheet already targets generic `input`, `select`, and `textarea` inside `.hchg-form-card`, so a plugin form dropped into that spot inherits the same dark, gold-focus styling. For Contact Form 7, wrap the shortcode like this to keep the card treatment:

```html
<div class="hchg-form-card">[contact-form-7 id="123" title="Request Honors"]</div>
```

Also update the duty-line phone number `(910) 555-0104` and the email `honorguard@harnettcounty-ng.org` — those are placeholders from the original mockup.

---

## Troubleshooting

**Pages look plain / no gold.** The CSS didn't save. Re-check Appearance ▸ Customize ▸ Additional CSS and confirm the `@import` line for Google Fonts is the very first line.

**Header sits on top of the content.** The header is `position: fixed` by design. Each page's first section already carries top padding to clear it. If you insert a new section above the hero, give it `padding-top: 120px`.

**Cards don't tilt, stats don't count.** The JS snippet isn't loading. Confirm the WPCode snippet is Active and set to Footer, not Header.

**Check icons are missing.** Elementor loads Font Awesome only when a page uses an icon widget. Go to **Elementor ▸ Settings ▸ Advanced** and make sure "Load Font Awesome 4 Support" / icon libraries aren't disabled.

**Everything is stacked on desktop.** Column widths import as percentages; if a section looks wrong, click the section handle and re-pick its structure (e.g. 50/50 or 33/33/33).
