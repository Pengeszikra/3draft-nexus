<p align="center">
  <img src="assets/3draft-nexus.svg" width="220" alt="3Draft Nexus logo">
</p>

# 3Draft Nexus

**Everything connected. Written in Blood.**

3Draft Nexus is a terminal whose tiles can also show 3D scenes, graphical programs and web pages.
It is a native [Blood](https://github.com/anomalyco/blood) window that starts as one tile with your shell.
Split it as in [Ghostty](https://ghostty.org), and open a [3Draft](https://github.com/Pengeszikra/3Draft) scene
or a game in any of the tiles.

## The `drnexus` command

Build it with Blood 0.0.25:

```sh
blood build drnexus.main --release -o build/drnexus
sh native/build.sh                     # optional, for graphical programs
sh native/get-browser.sh               # optional, for web pages
```

```sh
drnexus                    # a window with your shell
drnexus scene.3draft       # edit a scene
drnexus ./game             # run a graphical program
drnexus https://a.site     # open a web page
```

Inside Nexus the last three use the tile you type them in, and the terminal is back when they end.
Anywhere else they open a new window. `drnexus open SCENE`, `drnexus run PROGRAM` and `drnexus web ADDRESS` say which one you mean.

| Keys on macOS | Elsewhere | |
| --- | --- | --- |
| Cmd+D | Ctrl+Shift+O | split to the right |
| Shift+Cmd+D | Ctrl+Shift+E | split down |
| Cmd+W | Ctrl+Shift+W | close the tile |
| Cmd+Alt+arrows | Ctrl+Alt+arrows | go to the tile on that side |
| Cmd+[, Cmd+] | Ctrl+Shift+[, Ctrl+Shift+] | go to the previous, the next tile |
| Cmd+1 to Cmd+9 | Ctrl+Shift+1 to 9 | go to a tile by its number |
| Shift+Cmd+Enter | Ctrl+Shift+Enter | fill the window with the tile, and back |
| Cmd+J | Ctrl+Shift+J | the terminal behind a scene or a program, and back |
| Cmd+. | Ctrl+Shift+. | send Ctrl+C to the tile's shell, which ends a program |

Drag the line between two tiles to resize them. A new tile starts in the folder of the one it came from, and
`exit` closes a tile. Closing one where something still runs asks first. Only macOS has been tried so far.

### The editor

Scenes open in [Bloo3D-Ray](https://github.com/Pengeszikra/bloo3D-ray). Nexus looks for its checkout beside its own,
or where `BLOO3D_RAY` points. It needs the built `bloo3d-ray` program there and `node` (22 or newer) on the `PATH`.
The editor has all its own keys and commands; its [README](https://github.com/Pengeszikra/bloo3D-ray#editor) lists them.
`/save NAME` writes the scene to Downloads, and `/quit` brings the terminal back.

Closing a tile or the window with unsaved changes warns first; closing again within 30 seconds gives them up.
The editor does not read a scene again when its file changes, because that could undo your work.

The editor draws in a hidden window and Nexus shows its frames, about 30 a second.

### Graphical programs

Programs that draw with SDL2 and OpenGL run in a tile:

```sh
drnexus ./game
drnexus --light ./game
```

The program needs no changes. Its window stays hidden, its frames appear in the tile, and the pointer and the
keyboard go back to it. Several can run at once, one in each tile.

`--light` draws one pixel a point instead of the full Retina resolution. The picture is coarser and much faster:
[Wyoming](https://github.com/Pengeszikra/wyoming-space-station) runs at about 55 frames a second on an M1, against 16 to 25 without it.

This needs macOS and a small library beside `drnexus`, built with SDL2 from Homebrew:

```sh
brew install sdl2
sh native/build.sh
```

- Only a program's first OpenGL window is shown.
- The program has to load SDL2 as a shared library, the same one the library was built with. Programs with SDL2
  built in, or protected by a hardened runtime, open their own window as usual. So does a program that a script starts
  through a system tool such as `/bin/sh`.
- A program that holds the mouse gets its movement, but the pointer stays free. At the edge of the tile the look
  goes on turning by itself.

### Web pages

```sh
drnexus https://example.com
drnexus web example.com
drnexus web                # an empty page, with the keyboard in the address bar
```

Pages are drawn by [Blood Browser](https://github.com/context-dot-dev/blood-browser), which has no window of its own.
`native/get-browser.sh` fetches the release this was tried with (13 MB, for Apple silicon) and checks its SHA-256.
Nexus also takes the program `BLOOD_BROWSER` names, or a `blood-browser` on the `PATH`.

| Keys on macOS | Elsewhere | |
| --- | --- | --- |
| Cmd+L | Ctrl+L | type an address, or words to search for with DuckDuckGo |
| Cmd+[, Cmd+] | Ctrl+[, Ctrl+] | back, forward |
| Cmd+R | Ctrl+R | load the page again, or stop loading |
| Cmd+C, Cmd+X, Cmd+V | Ctrl+C, Ctrl+X, Ctrl+V | copy, cut, paste |

- There is no sound or video, and heavy web apps can be slow or broken. Some sites turn the browser away as a bot.
- Its authors say it had no security audit yet. Do not sign in to accounts that matter, and do not open pages you do
  not trust.
- Every page starts without cookies, and they are gone when it closes. Downloads are refused.
- A link that wants a new window opens in the same tile. Questions a page asks in a dialog are answered with no.

### The viewer

With `--view`, or without bloo3D-ray, scenes open in a plain viewer. It reads a scene again whenever its file
changes and the camera stays where it is, so a tool in the terminal can edit what you see.

| Keys and pointer | |
| --- | --- |
| drag, arrows | turn the scene |
| right drag, Shift+drag | move it |
| wheel, `+`, `-` | closer, away |
| `0`, `F` | the saved view, the whole model |
| `q`, Escape | back to the terminal |

`drnexus --screenshot out.png scene.3draft` draws the window to a file without opening it.

The viewer reads `3draft-scene` versions 1 to 3 and only displays them. It does not edit scenes or play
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

The native application is in `src/` and the library for `drnexus run` in `native/`, with its tests in `src/drnexus_tests.blood`.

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
