# React Hooks Labs

This repository contains ten small, independent React projects. Each project has its own source files and Vite configuration, while the repository root owns the shared dependencies and lockfile. npm workspaces let all projects use the same root `node_modules` installation.

## Repository layout

```text
React-Hooks-labs/
├── package.json              # shared dependencies, workspace list, root scripts
├── package-lock.json         # one lockfile for the labs
├── node_modules/             # one shared dependency installation
├── eslint.config.js           # shared lint configuration
├── project01_CartSummary/
│   ├── package.json           # project name and project scripts
│   ├── vite.config.js
│   └── src/
└── project02_<Name>/          # create future labs in the same shape
```

Project folders are npm workspaces because the root `package.json` includes `project*`. Keep React, Vite, and other dependencies in the root package unless a lab truly needs an additional package. Install any new shared package once from the repository root; do not run `npm install` separately inside a project folder.

Tailwind CSS and its Vite plugin are installed as shared root development dependencies. Project 01 enables the plugin in `vite.config.js` and loads Tailwind from `src/index.css` with `@import "tailwindcss";`. To use Tailwind in a later lab, add the same plugin to that lab's Vite config and the import to its CSS entry file; no separate Tailwind installation is needed.

## First-time setup

From the repository root, run:

```sh
npm install
```

This installs the shared packages for every workspace. After that, start any individual project with its workspace script.

## Create project 02

1. Create a sibling folder such as `project02_<Name>`.
2. Copy the starter structure from `project01_CartSummary` (`index.html`, `vite.config.js`, and `src/`). Do not copy `node_modules` or a lockfile.
3. Add a `package.json` in the new folder and give it a unique npm workspace name. Keep the scripts consistent:

   ```json
   {
     "name": "project02-your-name",
     "private": true,
     "version": "1.0.0",
     "type": "module",
     "scripts": {
       "dev": "vite",
       "build": "vite build",
       "preview": "vite preview"
     }
   }
   ```

4. From the repository root, run `npm install` once to register the new workspace in the root lockfile. You do not need to install the existing React/Vite packages again.
5. Start the new lab from the root:

   ```sh
   npm run dev --workspace=project02-your-name
   ```

   Or, from inside its directory, run `npm run dev`.

Use `npm run build --workspace=project02-your-name` to build it. Replace `your-name` with the exact `name` from that project's `package.json`.

## Add a dependency

Run installs from the repository root so npm updates the shared root manifest and lockfile:

```sh
npm install package-name
npm install -D development-package
```

If a package should be used by only one project and you want to keep its dependency list explicit, run `npm install package-name --workspace=project02-your-name` from the root instead. npm still stores the package in the shared root installation where possible.

## Existing starter files at the root

The root `src/` and `public/` folders are leftover Vite starter files; project 01 runs from `project01_CartSummary/`. Put future lab code in its own project folder, not in the root starter folders.
