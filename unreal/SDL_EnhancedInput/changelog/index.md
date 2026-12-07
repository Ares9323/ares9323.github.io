---
layout: doc
title: "SDL_EnhancedInput Changelog"
theme: unreal
hero_title: SDL_EnhancedInput
hero_sub: "Changelog"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: SDL_EnhancedInput, url: /unreal/SDL_EnhancedInput/}
  - {name: Changelog}
---
## 1.10 (2026-12-01)

- Android support: full SDL3 inside Unreal's GameActivity, flight sticks and generic joysticks, and DualShock 4 / DualSense touchpad (new "Capture Sony Touchpad On Android" setting).
- Player indicator LEDs: new SetGamepadPlayerLED Blueprint node and SDL.SetPlayerLED console command.
- The plugin loads in projects that have CommonUI disabled.
- Bundled SDL updated to 3.4.22 on every platform.

## 1.9 (2026-11-24)

- Option to assign joysticks (wheels and raw joysticks) to separate players, with Set/Get Joystick Controller Id nodes.
- Runtime switch to force all controllers to player 0 (console command SDL.ForceAllToPlayer0).
- Swap Nintendo face buttons by label (off by default), with a CommonUI glyph class for controller icons.
- Bundled SDL updated to 3.4.20, example character Blueprint refreshed.

## 1.8 (2026-10-07)

- Maintenance release.

## 1.7 (2026-10-03)

- Bundled SDL updated to 3.4.18 (from 3.4.2), Steam Controller type added.
- Custom gamepad mappings, GameInputRaw hint and hot-plug diagnostics.
- Sub-frame button transitions are replayed, and Mac is enabled.
- Axis threshold crossings, input timing stats and updated docs.
- Startup-only settings raise the editor restart prompt.
- Example content fixes.

## 1.6 (2026-07-29)

- Fixed example content asset naming.

## 1.5 (2026-07-28)

- Controller icons, empty presets for controllers, and common controller data and action data tables.
- Example content: input mapping contexts, map, character Blueprint and UI.
- Raw joystick axis deadzone, hard cutoff, and runtime Get/Set functions.
- CommonUI axis motion detect key and a CommonUI setup guide.
- Switch folder renamed to SwitchPro.

## 1.4 (2026-07-03)

- SDL functions exposed to project C++.
- Input devices register once per connection (fixes log spam).

## 1.3 (2026-06-23)

- Support for Unreal Engine 5.8 and general fixes.

## 1.2 (2026-05-21)

- Fixed input accumulation with PlayStation controllers.
- Patch for Unreal Engine 5.5 to work with Visual Studio 2026.

## 1.1 (2026-04-21)

- Wiimote support (nunchuk, IR pointer), DualSense trigger feedback, and haptics and LEDs for the G29 wheel.
- Wheel support, motion sensor values and widgets, touchpad debug widget and device list.
- Controller info and connection events, connection notification and developer settings to toggle features.
- Input Actions and Mapping Contexts, animated controller meshes, virtual joystick and simulation buttons.
- Multi-platform groundwork: libraries for Linux, macOS, iOS and Android.
- Fixed disconnection issues and wheel LED handling.

## 1.0 (2026-03-19)

- First release: SDL3 controller input for Enhanced Input.
- Working joystick, DualSense, and two Wiimotes.
- Developer settings with deadzones.
