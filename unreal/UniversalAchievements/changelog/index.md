---
layout: doc
title: "UniversalAchievements Changelog"
theme: unreal
hero_title: UniversalAchievements
hero_sub: "Changelog"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: UniversalAchievements, url: /unreal/UniversalAchievements/}
  - {name: Changelog}
---
## 1.0 (2026-11-27)

- First release: one achievement API for Steam, Epic Online Services and Google Play, usable from C++ and Blueprint.
- Achievements defined once in a data asset, with a separate store id per platform.
- The store is picked automatically at startup, or forced with a setting or a command line argument.
- Changes are saved locally first and queued while offline, then written to the store at the next login.
- Store states are read at login and merged with the local ones: progress never goes backwards.
- Incremental achievements with a step count.
- Steam is enabled for achievements only, so EOS stays the platform service.
- Optional automatic login, and Google Play auto login on Android.
