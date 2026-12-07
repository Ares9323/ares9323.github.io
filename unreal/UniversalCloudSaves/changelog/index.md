---
layout: doc
title: "UniversalCloudSaves Changelog"
theme: unreal
hero_title: UniversalCloudSaves
hero_sub: "Changelog"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: UniversalCloudSaves, url: /unreal/UniversalCloudSaves/}
  - {name: Changelog}
---
## 1.0 (2026-11-25)

- First release: keeps your save game slots in each store's cloud, usable from C++ and Blueprint.
- Backends: Google Play Saved Games on Android, Steam and Epic cloud on desktop, or none.
- Your game keeps using Save Game to Slot. The plugin reads the cloud copy first, so a newer save from another device is never overwritten.
- Conflict policies: Newest Wins, Prefer Cloud, Prefer Local, or a merge of your own in C++.
- Failed syncs retry at login and when the app returns to the foreground.
- Optional sync of every listed slot at startup.
