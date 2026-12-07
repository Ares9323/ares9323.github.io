---
layout: doc
theme: blender
title: "Blender2C2I Changelog"
hero_title: "Blender2C2I"
hero_sub: "Changelog"
crumbs:
  - name: "Home"
    url: "/"
  - name: "Blender"
    url: "/blender/"
  - name: "Blender2C2I"
    url: "/blender/Blender2C2I/"
  - name: "Changelog"
---

# Version history

## 2.1, 7 June 2026

- The console window no longer opens by default. Set `showConsoleWindow=true` in
  `Blender2C2I.config` to bring it back.

## 2.0, 18 November 2025

- Rewritten in C#, noticeably faster.
- Added a Blender add-on that lets files open in the session already running. Optional, and
  had to be switched on by hand.
- Settings moved inside the add-on folder.
- The name in the right click menu became customisable, with the version as a parameter.
- Support for the Blender 5.x beta.
- New icon, with inverted colours.

## 1.4, 14 November 2023

- Support for the Blender 4.0 stable release.

## 1.3, 31 January 2022

- Support for `.usd`, `.usda` and `.usdc`.
- Support for the Better FBX importer, switched on in `Blender2C2I.py`.

## 1.2, 2 May 2021

- Support for Blender 3.0.

## 1.1, 16 April 2021

- Generated a friendly name in the context menu, so several Blender installations could be
  told apart. The executable had to be renamed to match, since Windows treats two files of the
  same name as the same program.
- Fixed the maximized window on Blender 2.79.
- Included FileTypesMan by NirSoft, for repairing the context menu by hand.

## 1.0, 15 April 2021

- Python no longer had to be on the system PATH.
- The standard build hid the console; a separate Debug build showed it.
