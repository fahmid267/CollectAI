# CollectAI

CollectAI is a responsive AI tools directory built with React and Vite. It helps users discover featured AI products, browse tools by category, search the directory, and view tool-specific details.

**Repository:** [fahmid267/CollectAI](https://github.com/fahmid267/CollectAI)

## Features

- Curated featured tools and category browsing
- Search by tool name, creator, description, or tags
- Category filtering with URL-based search parameters
- Dedicated pages for every tool and category
- Responsive navigation, tool cards, news carousel, and animated UI effects
- Local JavaScript data sources with no required backend or API credentials
- Direct links to external AI tool websites

## Current Directory

The app currently includes tools such as:

- ChatGPT
- Claude
- DeepSeek
- Grok AI
- Gemini
- Perplexity
- GitHub Copilot
- Cursor
- Midjourney
- Adobe Firefly
- Canva Magic Studio
- NotebookLM
- Notion AI
- Grammarly
- Runway

Categories include text generation, code generation, image generation, research, brainstorming, and file analysis.

## Tech Stack

- React 19
- React Router
- Vite 8
- Tailwind CSS 4 and DaisyUI
- Radix UI
- GSAP and Motion
- Lucide and Tabler icons
- ESLint
- React Compiler

## Pages and Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page, featured tools, categories, and AI news |
| `/tools` | Full searchable and filterable tool directory |
| `/tools?q=search` | Search tools by keyword |
| `/tools?category=category-slug` | Filter tools by category |
| `/category/:categorySlug` | Tools in a specific category |
| `/tool/:toolName` | Tool details and external website link |

## Getting Started

### Prerequisites

- Node.js LTS
- npm

### Installation

```bash
git clone https://github.com/fahmid267/CollectAI.git
cd CollectAI/frontend
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed by Vite, typically `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The optimized static site is generated in `dist/`.

### Preview the Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
frontend/
├── components/             # Shared animation and visual components
├── public/                 # Public static assets
├── src/
│   ├── assets/             # Images, logos, and asset exports
│   ├── components/         # Cards, hero, carousel, and UI components
│   ├── data/
│   │   ├── categories.js   # Category definitions
│   │   └── tools.js        # Tool catalog and metadata
│   ├── layout/             # Navbar, footer, and page layout
│   ├── pages/              # Home, directory, category, and tool pages
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx            # React entry point and route configuration
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Customizing the Catalog

### Add or Update a Tool

Edit `src/data/tools.js`. Featured tools belong in `tools`; the complete directory combines `tools` and `additionalTools`.

```js
{
  title: "Example AI",
  description: "A short description of the tool.",
  creator: "Example Creator",
  image: null,
  link: "https://example.com/",
  categories: ["text-generation"],
  tags: ["Writing", "Productivity"],
  bestFor: ["Drafting", "Editing"],
  reviews: [],
}
```

Set `image` to an imported asset for a logo or leave it as `null` to display the tool's initial.

### Add or Update a Category

Edit `src/data/categories.js`. A category's slug should match the value used in each tool's `categories` array.

## Deployment

Build the project and deploy the generated `dist/` directory to a static host such as Vercel, Netlify, GitHub Pages, or Cloudflare Pages.

Because React Router uses browser routes, configure the host to rewrite unknown routes to `index.html`.

## Notes

- Tool and category information is stored locally in the frontend.
- News content displayed on the home page is currently static demo content.
- External tool pages open in new tabs.
- No environment variables or database setup are required for the current implementation.
