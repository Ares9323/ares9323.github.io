---
layout: doc
title: "SpoutMedia Documentation"
theme: unreal
hero_title: SpoutMedia
hero_sub: "Documentation"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: SpoutMedia, url: /unreal/SpoutMedia/}
  - {name: Documentation}
---
![Logo](Images/Logo.png)

# Spout and Syphon Media

Send video from Unreal Engine to another app on the same computer, or bring a
live feed into Unreal. The plugin uses **Spout2 on Windows** and **Syphon on
macOS**. Both use Unreal's Media Framework.

## Enable the plugin

Open **Edit → Plugins**, search for **Spout & Syphon Media**, enable it and
restart the editor. The existing **Spout Media Source** and **Spout Media
Output** asset names also apply on macOS.

## Send video from Unreal to OBS on macOS

1. Create a **Spout Media Output** asset and give it a **Source Name** such
   as \`Unreal Test\`.
2. In Unreal's **Media Capture** panel, select that output and a viewport or
   render target, then start the capture.
3. In OBS, add a **Syphon Client** source and select the Unreal sender with
   the name you set. OBS for macOS includes the Syphon client. See the
   [OBS Syphon source](https://github.com/obsproject/obs-studio/tree/master/plugins/mac-syphon).
4. Move the camera in Unreal and check that the OBS preview updates.

For a standard opaque feed, leave **Allow Transparency** off in OBS.
Transparent output requires an Unreal source that writes meaningful opacity
into the alpha channel.

## Receive video in Unreal

1. Start a Spout2 or Syphon sender for your platform.
2. Create a **Spout Media Source** and select the sender. With **Auto Scan**
   disabled, enter the sender name manually.
3. Open that source with a **Media Player** and use its **Media Texture** to
   display the feed in Unreal.

On macOS, the plugin uses **8-bit BGRA** with Metal and CPU copies.
Use a BGRA8 render target or enable pixel format conversion in Media Capture.
The **GPU Zero-Copy Transfer** and pixel format override options apply to
the Windows backend. macOS testing covered the UE 5.7 editor on Apple Silicon.

See [Unreal Engine's Media Framework documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/media-framework-in-unreal-engine)
for more about Media Players, Media Textures and Media Capture.
