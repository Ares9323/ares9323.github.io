---
layout: doc
title: "AresQuests Changelog"
theme: unreal
hero_title: AresQuests
hero_sub: "Changelog"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: AresQuests, url: /unreal/AresQuests/}
  - {name: Changelog}
---
## 1.0 (2026-03-09)

### Added

- Quest graph editor with a search box to find nodes quickly.
- Replicated quests for multiplayer, with a Quest Manager you can find from the player state.
- Task and objective system, with an OnObjectiveTagCompleted event and tag checks on notifications.
- Marker and possession objectives.
- Gameplay tag utilities: create tags from the quest editor and filter quests by chapter tag.
- 3D pathfinding: voxel octree volume with optional Capsule, Box or Sphere agent shapes (radius and half height), asynchronous generation by default, and a debug view of the octree in the editor.
- Persistent IDs generated from actor GUIDs, entry node prerequisites, and objectives rebuilt into the graph.
- Example content with a guide, plus custom icons.
- Support for Android, iOS and macOS.

### Changed

- Consumed actors are restored when a quest restarts.
- Updated to support Unreal Engine 5.8.

### Fixed

- Quest names not showing up in the editor.
- Saving and loading no longer ends active quests.
