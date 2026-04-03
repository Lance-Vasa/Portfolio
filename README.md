# Portfolio Website

Single-page portfolio website built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Mobile-first layout
- Interactive hover-lift cards
- Informative sections for about, skills, projects, approach, and contact
- Tailwind CSS v4 with the Vite plugin

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## GitHub Pages

This project is configured for deployment to the GitHub repository `Lance-Vasa/Portfolio`.

Deployment is handled by the GitHub Actions workflow in `.github/workflows/deploy.yml`.

After pushing this project to GitHub:

1. Open the repository on GitHub.
2. Go to Settings > Pages.
3. Set Source to `GitHub Actions`.
4. Push to `main` to trigger deployment.

The published site URL will be:

```text
https://lance-vasa.github.io/Portfolio/
```
*** Add File: c:\Users\lance\MAMP\htdocs\portfolioLanceVasa\.github\workflows\deploy.yml
name: Deploy Portfolio

on:
	push:
		branches:
			- main
	workflow_dispatch:

permissions:
	contents: read
	pages: write
	id-token: write

concurrency:
	group: pages
	cancel-in-progress: true

jobs:
	build:
		runs-on: ubuntu-latest
		steps:
			- name: Checkout
				uses: actions/checkout@v4

			- name: Setup Node
				uses: actions/setup-node@v4
				with:
					node-version: 22
					cache: npm

			- name: Install dependencies
				run: npm ci

			- name: Build site
				run: npm run build

			- name: Setup Pages
				uses: actions/configure-pages@v5

			- name: Upload artifact
				uses: actions/upload-pages-artifact@v3
				with:
					path: ./dist

	deploy:
		environment:
			name: github-pages
			url: ${{ steps.deployment.outputs.page_url }}
		runs-on: ubuntu-latest
		needs: build
		steps:
			- name: Deploy to GitHub Pages
				id: deployment
				uses: actions/deploy-pages@v4
