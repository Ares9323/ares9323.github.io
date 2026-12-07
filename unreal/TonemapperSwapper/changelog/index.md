---
layout: doc
title: "TonemapperSwapper Changelog"
theme: unreal
hero_title: TonemapperSwapper
hero_sub: "Changelog"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: TonemapperSwapper, url: /unreal/TonemapperSwapper/}
  - {name: Changelog}
---
## 1.6 (2026-11-07)

- Fixed the Asset Registry discovery cache so it works again.
- Template for the PostProcessTonemap shader on Unreal Engine 5.9.

## 1.5 (2026-08-28)

- Fixed a Perforce read-only config warning on startup.

## 1.4 (2026-06-26)

- Added the Khronos tonemapper.

## 1.3 (2026-06-19)

- Added Reinhard, linear, Hejl and Hable tonemappers.
- Dockable widget for fast settings.
- Preserve Emissive Color option, with fixed edges on emissive materials.
- Auto update is off by default and template defaults changed.
- Removed a duplicated menu entry and added support for Unreal Engine 5.8.

## 1.2 (2026-05-05)

- Fixed the tonemapper not reapplying at runtime when the post process extent changes in a sublevel.
- Added a total refresh button and removed a double compile at startup.
- Support for HDR and for non Windows builds, plus a Gran Turismo style tonemapper.

## 1.1 (2026-02-19)

- First release as TonemapperSwapper (renamed from AgX).
