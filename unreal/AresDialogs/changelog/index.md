---
layout: doc
title: "AresDialogs Changelog"
theme: unreal
hero_title: AresDialogs
hero_sub: "Changelog"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: AresDialogs, url: /unreal/AresDialogs/}
  - {name: Changelog}
---
## 1.0 (2026-03-09)

### Added

- Dialog graph editor with a search box to find nodes quickly.
- Replicated dialogs for multiplayer.
- Mood and multiple portraits per speaker.
- Narration audience routing for co-op play and level-wide broadcast.
- World state on the dialog manager, with choices filtered before they are sent to the client and hidden nodes skipped.
- Localization support.
- Gameplay tag utilities: create tags from the editor and filter by chapter tag.
- Example content with a guide, plus custom icons.

### Changed

- Removed the skill check from dialogs.
- Updated to support Unreal Engine 5.8 and fixed deprecation warnings.
