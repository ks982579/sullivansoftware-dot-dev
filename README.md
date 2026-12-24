# sullivansoftware-dot-dev

Kevin Sullivan's portfolio website built with Next.js 15, with two switchable themes: Retro Neon (default) and Japanese Retro.

## Features

- **Portfolio & Projects** - Showcase of software engineering projects
- **Blog** - Technical blog posts with MDX support and syntax highlighting
- **Todo List** - Hierarchical todo management with workspaces (Project → Epic → Story → Task)
- **Text to Speech** (`/x-to-speech/text`) - Browser-based TTS tool with PDF text cleanup utilities
- **File to Speech** (`/x-to-speech/file`) - Listen to PDF, plain text and Markdown files block by block
- **Two Themes** - Retro Neon (dark) and Japanese Retro (light); see `src/theme/README.md`

## Next Intro

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Install dependencies. The variable skips a CUDA download in `onnxruntime-node` that otherwise fails on Linux x64 (see "Known Deployment Issues" in `CLAUDE.md`):

```bash
ONNXRUNTIME_NODE_INSTALL_CUDA=skip npm install
```

Then run the development server:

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

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Images and Git LFS

Files under `public/images/` are stored with [Git LFS](https://git-lfs.com) on GitHub. Git itself only keeps a small pointer file for each one. No `.lfsconfig` is needed.

Set up each machine once, **before adding any images** (Debian/Ubuntu shown):

```bash
sudo apt install git-lfs
git lfs install
git lfs pull
```

After that, use `git add`, `git commit` and `git push` as normal. To list the files LFS is storing, run `git lfs ls-files`.

> **Never run `git lfs migrate`.** It rewrites Git history and can wreck branches.

If images look broken locally, they are probably still pointer files: run `git lfs pull`.

### Asked for your SSH passphrase several times per push?

LFS opens its own SSH connections as well as Git's, and each one asks if no SSH agent is remembering your key. For a single terminal session:

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/github   # path to your GitHub key
```

For a permanent fix when working over SSH, add this to `~/.bashrc`. With `AddKeysToAgent yes` set for GitHub in `~/.ssh/config`, you are asked once every 8 hours:

```bash
# SSH logins don't get the desktop's key agent, so share one between all terminals
if [ -z "$SSH_AUTH_SOCK" ]; then
    export SSH_AUTH_SOCK="$HOME/.ssh/agent.sock"
    ssh-add -l >/dev/null 2>&1
    if [ $? -eq 2 ]; then
        rm -f "$SSH_AUTH_SOCK"
        ssh-agent -a "$SSH_AUTH_SOCK" -t 8h >/dev/null
    fi
fi
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Giving Credit

- Shooting Star CSS from [CodeSandBox.io](https://codesandbox.io/p/sandbox/css-shooting-stars-animation-w96ut)

## Material UI

Material UI fits well into React applications.
Looks like there is a little extra configuration for Next.js.
Check out [Next.js Integration | mui.com](https://mui.com/material-ui/integrations/nextjs/) for info.

```bash
npm install @mui/material-nextjs @emotion/cache
```

Yes, I started this project with an idea of picking up TailWind.
However, I founds MUI, and am making the move before it's too late.

---

[Follow guide for NerdFonts and NeoVim development](https://gist.github.com/roopaish/e6ce7f9eb91634684d47e86d19e3e461)

I added:

```bash
bun add -d @webgpu/types
```

This is because the new Text-to-speech checks for webgpu but it is a little newer, so not fully supported in my older TS version. 
