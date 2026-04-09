# Week 2 Website

This repo is set up as a static SvelteKit site with Tailwind CSS, a Docker-based VS Code Dev Container, and a GitHub Pages deployment workflow.

## Open In The Dev Container

1. Open the repo in VS Code.
2. Choose `Dev Containers: Reopen in Container`.
3. Wait for the container to finish `postCreateCommand`, which installs dependencies, applies your Git identity, and runs a type check.

## Run Locally

```sh
npm run dev
```

The app runs on port `5173` in the dev container, with preview available on `4173`.

## Build For Production

```sh
npm run build
```

## GitHub Actions And Pages

Pushes to `main` trigger `.github/workflows/deploy.yml`.

The workflow now:

- builds the same Docker image defined in `.devcontainer/Dockerfile`
- runs `npm ci`, `npm run check`, and `npm run build` inside that container
- deploys the generated `build/` output to GitHub Pages

For GitHub Pages, the workflow automatically builds with the correct base path for either:

- a project site like `https://username.github.io/repo-name/`
- a user or organization site like `https://username.github.io/`

## Notes

- Your original plain HTML/CSS/JS version was preserved in `legacy-site/`.
- The container uses Node 22 LTS for a stable toolchain.
