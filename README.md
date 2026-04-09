# Week 2 Website

This repo is now set up as a static SvelteKit site with Tailwind CSS, a Docker-based VS Code Dev Container, and a GitHub Pages deployment workflow.

## Open In The Dev Container

1. Open the repo in VS Code.
2. Choose `Dev Containers: Reopen in Container`.
3. Wait for the container to finish `postCreateCommand`, which installs dependencies, applies your Git identity, and runs a type check.

## Run Locally

```sh
npm run dev
```

## Build For Production

```sh
npm run build
```

For GitHub Pages, the workflow automatically builds with the correct base path for either:

- a project site like `https://username.github.io/repo-name/`
- a user or organization site like `https://username.github.io/`

## Notes

- Your original plain HTML/CSS/JS version was preserved in `legacy-site/`.
- The container uses Node 22 LTS for a stable toolchain.
