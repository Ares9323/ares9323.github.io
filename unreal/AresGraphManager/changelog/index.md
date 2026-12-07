---
layout: doc
title: "AresGraphManager Changelog"
theme: unreal
hero_title: AresGraphManager
hero_sub: "Changelog"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: AresGraphManager, url: /unreal/AresGraphManager/}
  - {name: Changelog}
---
## 1.7 (2026-07-31)

Wire routing and auto insert
- Orthogonal wire router with node avoidance, zoom-stable straight wires and corridor spacing. Node avoidance is bound to Alt only.
- StraightenTolerance setting snaps near-aligned wires straight.
- Auto insert works on short wires and matches the auto connect range. Fixed several preview and drop issues.
- Separate Pin Offset for the Reference Viewer.

Formatting
- Graph formatter with comment wrapping and handling of dangling exec nodes and protected reroutes.
- Optional auto format after adding a node, and Format on Material, PCG, Niagara, Behavior Tree and other graphs.

Node commands and shortcuts
- Node commands with default shortcuts, grouped by kind in the settings, plus settings pages with per-page reset and toolbar icons.
- Bypass for multiple nodes, Replace Node, and Reroute Insert on every graph. X inserts a reroute on the hovered wire.
- Node navigation, swap, rotate pin links, select linked, auto parent node, and cast double-click.
- Pin value clipboard and keyboard editing, comment bubbles toggle, Space / Shift+Space node toggles, purity toggle on middle click.
- Alt+X marquee and Shift+Alt+Delete (also deletes unlinked nodes).

Compatibility
- Active on MetaSound graphs by default, material graph support for reroute insert and bypass.
- Support for Unreal Engine 5.5, 5.7 and 5.8, with a backport to 4.27 including an editor theme and an Accent Hue setting.
- Fixed undo and AnimGraph wire and layout issues.

## 1.6 (2026-06-10)

- First release as AresGraphManager (previously OctaGraph).
- Fixed broken materials after the rename and bugs in the animation graph.
- Wire routing is redirected when the auto insert modifier is pressed.
