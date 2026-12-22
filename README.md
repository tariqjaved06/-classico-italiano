<div align="center">

# Classico Italiano

A restaurant website with a browsable menu and a filterable dish gallery.

<sub>HTML · Tailwind CSS v4 · Vanilla JavaScript</sub>

</div>

## At a glance

| Area | Details |
| --- | --- |
| Explore | Browse the menu, visit the dish gallery, and find contact information. |
| Start here | Open `index.html` in a browser. |

## About

Classico Italiano is a restaurant website built around an interactive dining experience rather than a static menu list. Visitors can browse a full Italian menu, click into any dish to see its details, and explore a dynamic photo gallery — all styled with a custom typography and color system designed specifically for the brand.

---

## Features

- **Interactive menu** — click any dish to view its full details
- **Dynamic dish gallery** — photo gallery built to scale across the full menu
- **17-item menu**, driven from a single centralized data file rather than hardcoded per dish
- **Custom design system** — bespoke color palette paired with **Fraunces** (display) and **Work Sans** (body) typography
- **Modular JavaScript** — functionality split across dedicated files by responsibility (gallery, menu interaction, dish detail rendering)
- **Multi-page structure**, fully responsive
- **Deployed live on GitHub Pages**

---

## Tech Stack

|
 Technology 
|
 Purpose 
|
|
---
|
---
|
|
 HTML5 
|
 Page structure across the multi-page site 
|
|
 Tailwind CSS v4 
|
 Styling, layout, and a custom theme configuration 
|
|
 JavaScript 
|
 Interactive menu, gallery, and dish-detail behavior 
|
|
 GitHub Pages 
|
 Live deployment 
|

---

## Project Structure

```text
Classico-Italiano/
│
├── index.html
├── (additional pages)
│
├── js/
│   ├── gallery.js          # Dynamic dish gallery logic
│   ├── menu-click.js        # Handles click-to-view menu interaction
│   ├── menu-details.js        # Renders individual dish detail views
│   └── dishes-data.js           # Centralized data for all 17 menu items
│
└── assets/                          # Images and other static assets
```

*Adjust file/folder names above if they differ from your actual repo — this reflects the structure as described.*

---

## Design System

- **Typography:** Fraunces for display/headings, Work Sans for body text
- **Color system:** a bespoke palette built specifically for the Classico Italiano brand, not a generic template theme
- **Framework:** built on Tailwind CSS v4 with a custom theme configuration rather than default Tailwind styling

---

## Live Site

Deployed via GitHub Pages — `[Add live site URL here]`

---

<div align="center">

Built by **Tariq Javed**

</div>
