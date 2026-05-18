# 🎧 DJ Reels

![App Preview](https://imgix.cosmicjs.com/987437e0-52a9-11f1-8305-f921d082af6c-autopilot-photo-1516450360452-9312f5e86fc7-1779102378581.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

An Instagram-style reel showcase for DJ events powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🎬 Vertical video reel feed (Instagram-inspired)
- 🎧 DJ profiles with genre, bio, and Instagram links
- 📅 Event details with date, location, and music track
- #️⃣ Hashtag display
- 📱 Fully responsive, mobile-first design
- 🌙 Dark neon-themed UI

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a0af270a6022ba888908db1&clone_repository=6a0af340a6022ba888908dcf)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: create a small instagram reel for a dj event"

### Code Generation Prompt

> create a small instagram reel for a dj event

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org) - Type-safe development
- [Tailwind CSS](https://tailwindcss.com) - Utility-first styling
- [Cosmic SDK](https://www.cosmicjs.com/docs) - Headless CMS integration

## Getting Started

### Prerequisites
- Bun (or Node.js 18+)
- A Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all reels with connected DJ data
const { objects: reels } = await cosmic.objects
  .find({ type: 'reels' })
  .depth(1)

// Fetch a single DJ
const { object: dj } = await cosmic.objects
  .findOne({ type: 'djs', slug: 'dj-slug' })
  .depth(1)
```

## Cosmic CMS Integration

This app uses two content types:
- **djs**: DJ profiles with name, bio, photo, Instagram, and genre
- **reels**: Event reels with video, cover image, connected DJ, music track, hashtags, date, and location

## Deployment

Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com). Set these environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->