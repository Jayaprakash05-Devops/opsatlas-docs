# OpsAtlas Public Docs Repository Template

This directory is a ready-to-copy scaffold for a separate public GitHub repository that publishes the product-facing OpsAtlas documentation.

## Purpose

Use this template when:

- the main application repository remains private
- product documentation should be public
- operator and deployment documentation should stay private

## What This Template Contains

- a public-safe `mkdocs.yml`
- a GitHub Pages workflow
- public product documentation pages
- shared documentation CSS and JavaScript assets

## What This Template Excludes

- deployment runbooks
- EKS and infrastructure guides
- internal architecture documents
- release history and internal release templates
- internal billing and enforcement details

## How To Use This Template

1. Create a new public GitHub repository, for example `opsatlas-docs`.
2. Copy the contents of this directory into that repository.
3. If you keep the suggested repository name, no MkDocs URL changes are needed.
4. If you use a different repository name, update `mkdocs.yml`.
5. Push to the new public repository.
6. In GitHub, enable Pages with `GitHub Actions` as the source.
7. Let the `Deploy Docs` workflow publish the site.

If the deploy job fails with `HttpError: Not Found` in `actions/deploy-pages@v4`, GitHub Pages is not enabled for that repository yet. Save the Pages source setting first, then rerun the workflow.

This repository can also be updated automatically from the private `opsatlas` repository if that repo runs the `Sync Public Docs Repo` workflow with a token that can push here.

## Preconfigured Values

This template is already configured for:

- GitHub user: `Jayaprakash05-Devops`
- public repository: `opsatlas-docs`
- Pages URL: `https://jayaprakash05-devops.github.io/opsatlas-docs/`

If you use a different GitHub user or repository name, update:

- `mkdocs.yml`
- the repository URL in this README if desired

## Suggested Repository Name

- `opsatlas-docs`

## Suggested Published URL

- `https://jayaprakash05-devops.github.io/opsatlas-docs/`

## Syncing Public-Safe Docs From The Private Repo

From the private repository, run:

```bash
./scripts/sync_public_docs.sh
```

This refreshes the copied public-safe content inside `public-docs-repo/` before you push it to the separate public repository.