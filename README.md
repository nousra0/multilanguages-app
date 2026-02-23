# Multi-Language App (i18n)

A **Next.js** app with **internationalization (i18n)** and **Bootstrap**, featuring a responsive layout and RTL support (e.g. Arabic).

## Features

- **3 locales**: English (default), العربية (Arabic, RTL), Français (French)
- **next-intl** for type-safe translations and locale-aware routing
- **Bootstrap 5** for layout and components
- **Responsive** design with a custom theme (teal, coral, cream)
- **Language switcher** in header and footer

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use the language buttons to switch between **English**, **العربية**, and **Français**. Arabic uses RTL layout automatically.

## Project structure

- `app/[locale]/` – Locale-specific layout and pages
- `components/` – Header, Footer, LanguageSwitcher
- `i18n/` – Routing and request config for next-intl
- `messages/` – JSON files: `en.json`, `ar.json`, `fr.json`

## Add or edit translations

Edit the JSON files in `messages/` (e.g. `messages/en.json`). Use the same keys in each file so every locale stays in sync.
