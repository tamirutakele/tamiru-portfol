# Tamiru Takele — 3D Software Engineering Portfolio

A React-based portfolio website built with Vite, with a 3D presentation and a contact form integration.

## Overview
This project is a personal portfolio intended to present the developer's background, skills, and projects through a modern web interface. The repository uses Vite and includes a `src/` source directory and a `public/` assets directory.

## Technologies
- React — component-based user interface
- Vite — development server and production build
- JavaScript
- Tailwind CSS — utility-first styling configuration
- PostCSS
- Three.js / React Three Fiber ecosystem — 3D content (verify dependencies in `package.json`)

## Requirements
- Node.js (LTS recommended)
- npm

## Installation
```bash
git clone https://github.com/tamirutakele/tamiru-portfol.git
cd tamiru-portfol
npm install
```

## Environment configuration
If the contact form uses Web3Forms, copy the example environment file and add your own key:
```bash
cp .env.example .env
```
On Windows PowerShell:
```powershell
Copy-Item .env.example .env
```
Set the required environment variable in `.env` according to the source code. Never commit a real API key or secret.

## Run the development server
```bash
npm run dev
```
Open the local URL printed by Vite in the terminal (commonly `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Assets and content
- Place public images and downloadable documents in the appropriate `public/` subfolders.
- Update portfolio content and project links in the relevant source files.
- Check asset paths carefully when deploying to a subpath or GitHub Pages.

## Deployment
Build the project with `npm run build`, then deploy the generated `dist/` directory using a hosting service configured for Vite static sites. Follow the repository's deployment workflow if one is present.

## Author
**Tamiru Takele**

- GitHub: https://github.com/tamirutakele

---
Use the repository's `package.json` as the source of truth for exact dependencies and scripts.
