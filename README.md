This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## GitHub REST API Blog CMS

Blog posts are stored as Markdown files inside `content/blog/*.md` and published directly to GitHub via server-side Next.js Route Handlers (`/api/blog` and `/api/blog/[slug]`) calling `PUT /repos/{owner}/{repo}/contents/{path}`.

### 1. Create a Fine-Grained GitHub Token

1. Go to GitHub **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
2. Create a token scoped **only** to `Coder-Tarun01/fridgerepairinkakinada`.
3. Under **Repository permissions**, set **Contents** to **Read and write**.

### 2. Configure Vercel Environment Variables

Add the following variables in **Vercel Project Settings → Environment Variables** (never prefix any of them with `NEXT_PUBLIC_`), and optionally in `.env.local` for local development (see `.env.example`):

| Variable | Description | Example |
| --- | --- | --- |
| `GITHUB_TOKEN` | Fine-grained GitHub PAT (`Contents: Read and write`) | `github_pat_...` |
| `GITHUB_OWNER` | GitHub username or org | `Coder-Tarun01` |
| `GITHUB_REPO` | Repository name | `fridgerepairinkakinada` |
| `GITHUB_BRANCH` | Target branch that triggers Vercel builds | `main` |
| `GITHUB_CONTENT_DIR` | Folder in GitHub storing Markdown posts (must match `content/blog` for built-in rendering) | `content/blog` |
| `BLOG_ADMIN_SECRET` | Strong passphrase protecting `/admin/blog` and `/api/blog` | random 32+ char string |

### 3. Publish & Auto-Deploy

1. Open `/admin/blog` on your deployed site (or locally at `http://localhost:3000/admin/blog`).
2. Unlock with your `BLOG_ADMIN_SECRET` passphrase.
3. Create a new post, select an existing post from the sidebar to edit it, upload images or videos (`public/media/blog/`, max 4 MB per file to fit Vercel's serverless body limit; video Markdown renders as an HTML5 `<video>` player), or click **Delete** to remove a post from GitHub (with confirmation).
4. Submit to commit the Markdown file directly to `main`. Vercel detects the push and automatically rebuilds and redeploys `/blog` and `/blog/<slug>`.
