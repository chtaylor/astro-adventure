# Astro Adventure

A clean and fresh modern Astro blog theme with excellent readability and large typography.

![Screenshot](https://raw.github.com/chtaylor/astro-adventure/master/screenshot.png)

## Features

- **Clean Design** - Minimalistic design with warm orange accents
- **Responsive Design** - Fully responsive for mobile and desktop
- **Dark Mode** - Automatic theme switching based on time and user preference
- **Markdown Support** - Full markdown support
- **Tag Pages** - Browse posts by tags
- **Pagination** - Pagination

## Tech Stack

- **Astro** - Static site generator
- **Pagination** - Pagination
- **Related Posts** - Recommended posts on details page

## Getting Started

### Prerequisites

- Node.js (v22.12.0 or higher)
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/chtaylor/astro-adventure

# Navigate to the project directory
cd astro-adventure

# Install dependencies
npm install

# Start development server
npm run dev
```

### Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Project Structure

```
├── src/
│   ├── components/             # Reusable components
│   │   ├── BaseHead.astro      # Base head component
│   │   ├── Footer.astro        # Footer component
│   │   ├── FormattedDate.astro # Date formatting
│   │   ├── Header.astro        # Header component
│   │   ├── HeaderLink.astro    # Header link component
│   ├── content/                # Blog content
│   │   └── blog/               # Blog posts
│   ├── layouts/                # Page layouts
│   │   └── BlogPost.astro      # Blog post layout
│   ├── pages/                  # Page routes
│   │   ├── blog/               # Blog listing (index.astro)
│   │   ├── tags/               # Tag pages (index.astro, [tag].astro)
│   │   ├── about.astro         # About page
│   │   └── index.astro         # Home page
│   └── consts.ts               # Site constants
│   └── content.config.ts       # Content collection configuration
├── astro.config.mjs            # Astro configuration
├── package.json                # Project dependencies
└── README.md                   # This file
```

## Adding Blog Posts

Create new markdown files in `src/content/blog/`:

```markdown
---
title: Post Title
description: Post description
pubDate: 2026-07-24
tags: ["tag1", "tag2"]
---
```

## License

This project is open source and available for personal use.

## Acknowledgments

- Built with [Astro](https://astro.build/)
- Phil Nash - [astro-pagination, astro-related-content]
- Example Images [Unsplash](https://unsplash.com/) - 
[Alexey Iskhakov, Benjamin Voros, Daniel Leone, Embla Voss, Gaspar Zaldo, Jeremy Bishop, Jerry Zhang, John Towner, Nathan Anderson, Neha Maheen-mahfin, Pranav Thombare, Rohit Tandon, Tobias Keller]
