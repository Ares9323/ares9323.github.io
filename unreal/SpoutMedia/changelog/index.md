---
layout: doc
title: "SpoutMedia Changelog"
theme: unreal
hero_title: SpoutMedia
hero_sub: "Changelog"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: SpoutMedia, url: /unreal/SpoutMedia/}
  - {name: Changelog}
---
## 2.0 (2026-07-26)

- CPU readback of frames to fix a GPU device hang on Unreal Engine 5.8.
- Fixed the output device hang on 5.8, restored output in the 5.8 create menu, and added a frame rate limiter.
- Bundled Spout SDK updated to 2.007.017, with frame counting.
- Example content with sender and receiver map, materials and Blueprints.
- Support for Unreal Engine 5.8.

## 1.4 (2026-03-09)

- Fixed a build mismatch on Fab and removed unneeded D3D11 and D3D12 dependencies.

## 1.3 (2026-03-09)

- Fixed Spout in packaged builds and in builds from the Marketplace plugins folder.
- Option to invert alpha.

## 1.2 (2026-03-08)

- Auto scan works with media bundles, with a switch to turn it on or off.
- The Spout library is loaded from the plugin's third-party folder.

## 1.1 (2026-03-07)

- Fixed a crash on editor shutdown.
- Spout libraries are included with the plugin so builds work.

## 1.0 (2026-02-17)

- First release: send and receive Spout video as an Unreal media source.
- Sources are detected automatically.
- Fix for Unreal Engine 5.5.
