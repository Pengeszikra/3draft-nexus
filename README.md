<p align="center">
  <img src="assets/3draft-nexus.svg" width="220" alt="3Draft Nexus logo">
</p>

# 3Draft Nexus

**Everything connected. Written in Blood.**

3Draft Nexus explores a workspace where a terminal and a 3D view can sit side by side.
The first goal for the native Blood application is a pair of resizable panes.
One runs a text terminal. The other displays a graphical surface for [3Draft](https://github.com/Pengeszikra/3Draft) scenes.

## npm module

The dependency-free ES module provides project metadata and the SVG logo.
The native shell and the planned `drnexus` command are still in development.
This package installs no executable.

Install directly from GitHub with `npm install github:Pengeszikra/3draft-nexus`.

```js
import nexus, { name, version, tagline, status } from "3draft-nexus";

console.log(name, version, tagline);
console.log(nexus.status === status); // true
```

The default export is frozen. Asset tools can resolve `3draft-nexus/logo.svg`.
In Node.js, use `import.meta.resolve("3draft-nexus/logo.svg")` to get its URL.

## Development

Use Node.js 22 or newer for the tests. No build step is required.

```sh
npm test
npm pack --dry-run
npm pack
```

Versions follow the [mesh3ll](https://github.com/Pengeszikra/mesh3ll) calendar convention.
Use the two-digit year, month and day followed by a three-digit daily release number.
December 27, 2026 starts at `26.12.27001` and continues with `26.12.27002`.
Omit leading zeros from numeric version components. Update both `package.json` and
`npm/index.js` before packing. The prepack test checks that they agree.

## Credits and license

The workspace concept, module structure and logo come from [mesh3ll](https://github.com/Pengeszikra/mesh3ll).
The four pictograms use blood red (`#CC0000`) for 3Draft Nexus.

[MIT license](LICENSE) · [Disclaimer](DISCLAIMER.md) · [Felelősségi nyilatkozat](DISCLAIMER.hu.md)
