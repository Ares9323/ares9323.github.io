---
layout: doc
title: "AdvancedEditorUtilities Changelog"
theme: unreal
hero_title: AdvancedEditorUtilities
hero_sub: "Changelog"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: AdvancedEditorUtilities, url: /unreal/AdvancedEditorUtilities/}
  - {name: Changelog}
---
## 3.9 (2026-09-30)

- New Global Search (Ctrl+Alt+P) with an option to keep the last query.
- New Mesh Editing menu with Bake Transform (choose original or copy, pivot hover preview).
- Set Material for meshes, plus Pivot, Bounds and collision toggles and an Export button on the Static Mesh toolbar.
- Material Parameters window with save, revert, working undo, every parameter type and PBR material wiring.
- PBR map estimation, seamless textures and animation frame rate options for textures.
- Delete Connected Assets: lists only what nothing else uses and releases open levels first.
- Data Table and Data Asset conversion, folder templates and switchable menu entries with settings pages.
- Sims-style array placement by dragging a gizmo axis (follows the World/Local switch), array spline keeps edited tangents, Insert / Delete / Duplicate buttons on array element rows.
- Blueprint navigation, Quick Menus, Creation Defaults and Folder Bookmarks.
- Naming convention gains curve prefixes, a name lock and replication naming for custom events.
- Coloured tag dots, new Ares9323 toolbar section, context menu placement fallback.
- Various fixes and small improvements.

## 3.8 (2026-09-20)

- Native Slate View Modes and Console Commands panels. They remember folded categories and let you hide entries.
- Image resizer gets a preview table, scale modes and Content Browser integration.
- Select actors by asset, shared mesh or shared material.
- Build > Map Check is available as a Blueprint node.
- Outliner tab in the main widget, Nanite visualization list aligned with the engine.

## 3.7 (2026-09-15)

- The image resizer no longer overwrites originals when Replace is off.

## 3.6 (2026-08-28)

- New Physics Tools mode with Physics Drop and Physics Paint (push/pull, Drag and Select tools, brush palette).
- Landscape-to-mesh collision proxy, instanced mesh aware actions and Play/Pause simulation with the spacebar.
- Pivot edges and corners, gizmo refresh and transform-step shortcuts.
- The viewport repaints on transform edits even with Realtime off.
- Removed a buggy window resize function.

## 3.5 (2026-06-19)

- Support for Unreal Engine 5.8.

## 3.4 (2026-06-12)

- World Locker can hide non editable actors and has a Hide-at-Startup visibility column.

## 3.3 (2026-06-01)

- Many functions are exposed to Remote Control: Level Design tools, view modes, PIE start/stop and opening settings.
- Colors in the Outliner, including C++ classes with virtual tags.
- Prompts can be accepted automatically.

## 3.2 (2026-05-09)

- Pivot tool is limited to yaw only orientation and also affects instances. Reset pivot updates the values used in arrays.
- Refactored View Modes.

## 3.1 (2026-04-23)

- Naming convention adapter: auto rename on creation and import, prefix deduced from the class, auto capitalize after the prefix, optional suffix removal, mutable class support and Behavior Tree and State Tree prefixes.
- Preview and undo for the actor renamer. The Outliner Organizer prioritizes selected actors and detects abstract actor classes.
- Improved Array Creation tool with a source actor, pivot preview system, and source actors usable globally.
- Primitive data randomizer and a usable world location randomizer.
- Widgets refactored with reset values, and settings that failed to save or load are fixed.
- Custom primitives, explode instances to actors, convert to instances, and asset actions for Material Instances, Textures and Blueprints.
- Capture Nodes can zoom 2x.

## 3.0 (2026-04-02)

- New Level Design tools: align to bounds, snapping and aligning, duplicators, bound distribution, scale by distance, spawner and randomizer.
- 3D grid, Actor Swapper, scatter with minimum distance, spline array and a global widget with all tools.
- Undo support for instanced mesh changes.
- Static Mesh utilities for sockets (import/export) and pivot editing.
- Widget Groups, Content Browser extensions, viewport resizing, and auto zoom for graph screenshots.
- Preset comments, comment command, timeline node and custom math function.

## 2.11 (2026-03-07)

- Fixed AEU buttons.

## 2.10 (2026-02-26)

- Image resizer: drag and drop textures, select individual assets, resize in place.
- Reroute node on X, rename buttons, tab spacing fix, and graph tools rework.
- Removed duplicated menus from the Window menu and fixed corrupted widgets.

## 2.9 (2026-02-18)

- Half-resolution reference screenshot, updated documentation links.

## 2.8 (2026-02-09)

- Image Resizer and World Locker (with reorganized columns, "disable movement" and instanced HLOD exclusion).
- World Locker refreshes when the level changes.

## 2.7 (2026-02-08)

- Graph Screenshot feature (Capture Nodes command).
- Fixed Open in Explorer for the plugins folder and the Content Browser side panel.

## 2.6 (2026-01-30)

- Support for Unreal Engine 5.7.
- Fixed AEU not saving opened asset tabs correctly.

## 2.5 (2025-06-05)

- Support for Unreal Engine 5.6, and saved tabs have overwrite checks.

## 2.4 (2025-02-26)

- Open folders in the project path, new button icons, and settings category fixes.
- Fixed assets not loading when resolving objects.

## 2.3 (2025-02-04)

- Utility Blueprint callable functions are grouped under the AEU category.
- Data Table utilities for Unreal Engine 5.4 and later.

## 2.2 (2024-04-08)

- Support for Unreal Engine 5.4, improved renamer, and easier upgrade of utilities to 5.2 and later.
- Remapped shortcuts, and fixes for gate mappings and multiply.
- Toggle button behavior changes when the first parameter is "NeverActivate".

## 2.1 (2024-03-15)

- Material nodes, widget run shortcut, and view modes.
- New utilities for renaming and reparenting.
- Support for NE and NS prefixes.

## 2.0 (2024-03-12)

- Support for Unreal Engine 5.2 (including Copy Folder).
- New commands, nodes and a delegate node shortcut, with reorganized shortcuts.
- Default settings load when missing.

## 1.1 (2023-08-31)

- Settings buttons restored and settings fixes.
- Changed default plugin key.

## 1.0 (2023-01-23)

- First release: editor utilities with shortcuts for Unreal Engine 4.27 and 5.
