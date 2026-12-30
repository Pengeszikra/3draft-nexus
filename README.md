<p align="center">
  <img src="assets/3draft-nexus.svg" width="220" alt="3Draft Nexus logo">
</p>

# 3Draft Nexus

**Everything connected. Written in Blood.**

3Draft Nexus is a workspace where a terminal and a 3D view sit side by side.
The first version is a native [Blood](https://github.com/anomalyco/blood) window with two resizable panes.
One runs your shell. The other shows a [3Draft](https://github.com/Pengeszikra/3Draft) scene.

## The `drnexus` command

Build it with Blood 0.0.25 and open a scene:

```sh
blood build drnexus.main --release -o build/drnexus
build/drnexus scene.3draft
```

In the terminal pane, `drnexus open other.3draft` shows another scene (use the full path of the
command if it is not on your `PATH`). A scene is read again whenever its file changes, and the
camera stays where it is, so a tool in the terminal can edit what you see.

| Keys and pointer | |
| --- | --- |
| Cmd+1, Cmd+2 | keyboard to the terminal, to the scene |
| Cmd+D | panes side by side, or one above the other |
| Cmd+Enter | fill the window with this pane, and back |
| drag, arrows | turn the scene |
| right drag, Shift+drag | move it |
| wheel, `+`, `-` | closer, away |
| `0`, `F` | the saved view, the whole model |

Outside macOS, use Ctrl+Shift in place of Cmd. Only macOS has been tried so far.

`drnexus --screenshot out.png scene.3draft` draws the window to a file without opening it.

Nexus reads `3draft-scene` versions 1 to 3 and only displays them. It does not edit scenes or play
joints and animations. Of the saved view it uses only the camera and the background.

## npm module

The dependency-free ES module provides project metadata and the SVG logo.
It installs no executable: build `drnexus` from the source as shown above.

Install directly from GitHub with `npm install github:Pengeszikra/3draft-nexus`.

```js
import nexus, { name, version, tagline, status } from "3draft-nexus";

console.log(name, version, tagline);
console.log(nexus.status === status); // true
```

The default export is frozen. Asset tools can resolve `3draft-nexus/logo.svg`.
In Node.js, use `import.meta.resolve("3draft-nexus/logo.svg")` to get its URL.

## Development

Use Node.js 22 or newer for the tests. The npm module needs no build step.

The native application is in `src/`, with its tests in `src/drnexus_tests.blood`.

```sh
blood test
npm test
npm pack --dry-run
npm pack
```

Versions follow the [mesh3ll](https://github.com/Pengeszikra/mesh3ll) calendar convention.
Use the two-digit year, month and day followed by a three-digit daily release number.
December 27, 2026 starts at `26.12.27001` and continues with `26.12.27002`.
Omit leading zeros from numeric version components. Update `package.json`, `npm/index.js`,
`package.blood` and `VERSION` in `src/main.blood` together before packing. The prepack test checks that the first two agree.

## Credits and license

The workspace concept, module structure and logo come from [mesh3ll](https://github.com/Pengeszikra/mesh3ll).
The four pictograms use blood red (`#CC0000`) for 3Draft Nexus.

[MIT license](LICENSE) · [Disclaimer](DISCLAIMER.md) · [Felelősségi nyilatkozat](DISCLAIMER.hu.md)
