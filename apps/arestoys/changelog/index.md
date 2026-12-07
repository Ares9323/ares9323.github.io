---
layout: doc
theme: apps
title: "AresToys Changelog"
hero_title: "AresToys"
hero_sub: "Changelog"
crumbs:
  - name: "Home"
    url: "/"
  - name: "Apps"
    url: "/apps/"
  - name: "AresToys"
  - name: "Changelog"
---

Every release is also on [GitHub](https://github.com/Ares9323/AresToys/releases).

## 0.2.8

*2026-11-29*

### Capture
- Multi-region capture can export each region on its own: turn on "Export
  each region separately" on the Capture region step, or use the new
  "Capture multiple regions singularly" workflow. Every region gets its own
  file and History entry, and one notification at the end sums them up
  ("5 images saved"), with Show in folder and Copy URLs. If the workflow
  opens the editor, Esc drops only that region and moves on to the next.
- Shift+drag inside a region already drawn starts a new region instead of
  moving it.

### Workflows
- The focus outline of a step's toggle is now a pill, with the toggle's own
  rounded shape.

## 0.2.7

*2026-11-27*

### Explorer right-click menu
- AresToys entries in the Windows 11 context menu, no longer only under
  "Show more options". Turn on "Show in the Windows 11 menu" on the Right
  Click Menu page (Windows asks for administrator rights once). The AresToys
  submenu shows on files, folders and the folder background, and New+ gets
  an entry of its own. The classic copies are hidden so nothing shows twice,
  and uninstalling AresToys removes the entries.
- Other apps' entries that only live in the classic menu (Visual Studio Code,
  Visual Studio, WizTree and the like) can be brought into the Windows 11 menu
  too: check them on the Right Click Menu page and press Apply. Each one keeps
  its own name and icon, sits on its own line, and its classic copy is hidden.

### Workflows
- The Repeat step has a "while held" option: its steps repeat for as long as
  the workflow's hotkey stays pressed, and stop when it is released.

## 0.2.6

*2026-11-26*

### Explorer right-click menu
- "Create wormhole" is now the first entry of the AresToys submenu, on
  folders and on the background of an open folder, instead of a separate
  "Create AresToys Wormhole" entry at the top level of the menu.

## 0.2.5

*2026-11-23*

### Explorer right-click menu
- Two new entries in the AresToys submenu for files that another program keeps
  open. "Unlock file" says when nothing holds the file; otherwise it names the
  programs, asks, and closes their handles, opening the window only when the
  file stays locked. "View lock state" opens a window, LockHunter style, with
  the programs (name, PID, user, path) and the items each one holds, and Unlock,
  Unlock and delete, rename, copy, delete at the next restart, end the program
  and restart as administrator. Both work with AresToys closed and have a
  switch on the Right Click Menu page.
- "Unblock" is now "Trust file" (Peek's bar button too).
- Ctrl+Shift+N (new folder) works in folders with accented names.

### Windows running as administrator
- Always on top on a window running as administrator shows a notice instead
  of doing nothing: restart AresToys as administrator, or hide the notice for
  30 days.
- The Win shortcuts pressed while such a window is in front show the same
  notice. Win+V and Win+Shift+S stay Windows' own there.

### Wormholes
- Delete wormhole no longer closes every wormhole with an error.

## 0.2.4

*2026-11-15*

### Explorer right-click menu
- New "Unblock" entry for files and folders: it removes the "came from the
  internet" mark from downloaded files, so Explorer previews them again. On a
  folder it unblocks every file inside. It works with AresToys closed.
- The AresToys entries now sit in one "AresToys" submenu, so they do not crowd
  the menu. "New" (new file from template) stays at the top level.
- A new Right Click Menu page in the settings (it replaces the New File from
  Template page and is always in the sidebar) holds the Unblock and New
  switches, with the template options under New.

### Peek
- A bar over downloaded files says they came from the internet and has an
  Unblock button.
- A maximize button in the title bar, and F11 for full screen (Esc goes back
  to the window).
- Clicking Zoom, Browse, Show as or Open in again closes its menu instead of
  reopening it (issue #42).
- Optional keys, off by default (Peek settings, "Use A/D and W/S keys"): A
  and D show the previous and next file, W and S (or Up and Down) zoom the
  image.

## 0.2.3

*2026-11-09*

First release of the published history. The repository history was rewritten
into one commit per module and the earlier releases were withdrawn, so this
entry describes what AresToys does today. The development that led here is
summarised by area in "Earlier development" below.

### Clipboard history
- One searchable timeline for text, images, files, videos and capture results,
  stored in SQLite with full text search and encrypted payloads. A popup opens
  on Win+V, with custom categories, pinning, a filter strip, a vertical
  toolbar, a remembered geometry and Ctrl+1 to 9 quick paste.
- Per-item labels (F2, right-click or the box above the preview) that take
  part in the search, coloured tags with an AND / OR filter strip, a Trigger
  chip for items with a trigger sequence, drag to a category tab, and a
  user-controlled order for pinned items.
- Image files copied in Explorer get thumbnails, transparent images keep their
  alpha, and recordings can be trimmed frame-accurately into a new entry.
- Process blacklist, incognito hotkey, and automatic rotation by item count or
  age with per-category overrides.
- Ctrl+C does not lag the PC: the hooks run on their own thread and the copy is
  read and saved off the UI thread.
- Deleted items are removed from the database for good 24 hours after their
  delete, with their orphan files, and the file gives the space back.

### Capture and recording
- Region capture (Win+Shift+S) with a darkened overlay, window snap preview,
  multi-region selection, eight grip handles per rectangle, a magnifier with
  wheel zoom, a marching-ants crosshair and a draggable toolbar.
- Fullscreen, per-monitor, last region and active window capture, and full page
  webpage capture through WebView2.
- Screen recording to MP4 (Shift+PrtScn) and GIF (Ctrl+Shift+PrtScn) through
  FFmpeg, built from composable workflow steps.
- Configurable file name (prefix and token pattern including window title and
  program name) and sub-folder pattern, image format with a JPEG quality and a
  size based fallback, and an option to hide the app's own toast before a shot.
- Region capture and the screen colour picker open one hardware-rendered window
  per monitor instead of one window over the whole virtual screen, which left
  about 288 MB of video memory behind at every open. A selection, a move or a
  toolbar drag still crosses monitors, the toolbar stays whole inside one
  monitor and its spot is saved in physical pixels.
- The video memory of a closed capture or editor is given back: windows that
  are only hidden (the main window, the clipboard popup, the launcher) kept
  the GPU render device alive, so about 300 MB stayed held after the first
  capture. Now the process drops back to a few MB within a second.

### Screen colour picker
- Round magnifier with wheel zoom, pixel coordinates and copy formats (hex,
  RGB, HSB, CMYK, decimal, linear, BGRA), shared with the editor eyedropper.
- Other programs can call it: `AresToys.exe --pick-color [--initial RRGGBB]
  [--owner HWND] [--format hex|rgb|hsl]` prints the chosen colour.

### Pin to screen
- Always-on-top images and videos with drag, wheel zoom, adjustable opacity,
  a border, a lock state and Normal, Multiply and Screen blend modes.
- Pins come back after a restart at the same place and look. Pinned videos
  loop and have a seek bar, timecode and mute.

### Image editor
- Rectangle, ellipse, line and arrow (one primitive with per-end caps and a
  curved or triangle tip), freehand, text with outline, step counter, image,
  pixelate, blur, spotlight, smart eraser and multi-area crop.
- Effects are true layers in creation order, export included. Undo, Redo,
  Save as, Copy, Cancel and zoom are in the title bar, with a vertical toolbar
  and one properties panel that keeps a current style per tool and a Recent
  list. Several editors can be open at once.
- Colour picker with palette, recents and eyedropper. Alt+click edits a shape
  on the fly. An image opened from a file asks on Save whether to overwrite or
  save a copy.
- Magic eraser (local AI background removal with brush touch-up) and Trace
  open from the same toolbar and come back as an undoable swap.
- A closed editor no longer stays in memory when a crop selection was still
  pending at close.

### Image effects
- More than 60 effects in Adjustments, Manipulations, Filters and Drawings,
  an editor with a multi-preset list, a drag-reorderable chain, a live preview
  and a property grid with gradient and font pickers.
- `.sxie` presets import and export with the exact ShareX schema, assets
  included, and a file association opens them in the editor.
- The Apply effects preset step attaches a preset to any capture or clipboard
  workflow.

### Trace and QR codes
- Trace converts a raster image to SVG with the native VectorCraft engine,
  presets (Auto Color, 1 to 6 Colors, Outline, Flat Logo), a live WebView2
  preview and a manual palette picked with the eyedropper.
- QR generator with a live preview, error correction picker and PNG or SVG
  export, a decoder that reads a region, and workflow steps for both.

### Upload
- Ten bundled uploaders: Catbox, Uguu.se, paste.rs, Imgur, ImgBB, Pastebin,
  GitHub Gist, OneDrive, Google Drive and Dropbox.
- A declarative `.sxcu` engine for custom uploaders, with an optional file
  association and an import confirmation dialog.

### Launcher
- Keyboard overlay with an F1 to F10 strip and ten numeric tabs of 30 QWERTY
  cells, drag and drop assignment (files, folders, shortcuts, Store apps),
  search as you type, a docked mode with tab swapping, and cells that run a
  workflow. Shortcuts keep their arguments, window state and elevation.

### Workflows
- Every capture, clipboard and upload action is a chain of steps the user
  edits, reorders or disables: add-step search, repeat loops, Send key, Read
  Windows clipboard, Launch application with window mode and elevation, Run
  now from the workflow page, and a rebinder for hotkeys and mouse buttons
  (including Win+V and PrintScreen).

### Wormholes
- Floating desktop windows that mirror a real folder, with lock, collapse,
  hide, opacity, per-wormhole accent colour, tab groups, inline search, F2
  rename, favicons for web links, the native shell context menu, cut, copy,
  paste and delete, and named layout presets that follow the monitor setup.

### Window tools
- Zone based window snapping with a card-based layout editor, free form and
  grid layouts, per-monitor layouts and zone memory by program and window title.
- Always on top: pin the foreground window with a coloured frame from a hotkey.
- Image Resizer tasks, an Explorer menu for images and a Custom dialog.
- New+ creates files and folders from your own templates in an Explorer
  context menu. Ctrl+Shift+N creates a folder in Explorer, on the desktop and in
  file dialogs (Firefox Save image, Save as), including dialogs that show a
  known folder by name. The built-in New menu is hidden only while AresToys
  runs: the process that hid it gives it back on exit and on a fatal crash, and
  the satellite gives it back when the main app dies without asking it to quit.
- Peek previews files from Explorer with a shortcut: text, code, Markdown,
  HTML, SVG, images, videos and Windows preview handlers, with zoom modes.

### Dictation
- Hold a hotkey, speak, release: the text is typed into the focused window.
  Recognition runs on this PC with a Whisper model in English, Italian,
  Spanish, French or German, with a small pill showing the microphone level.
  Off by default. The settings page notes that on the graphics card the model
  can hold a lot of video memory while loaded, which belongs to the model and
  not to the rest of AresToys.

### Settings and app
- Dictation, Window snapping, New+, Peek and Always on top have their switches
  in App Settings > Modules, and their sidebar entries follow the module
  Enabled flags. Their view models load with the settings instead of when
  their page opens. Always on top has its own switch (off releases the pinned
  windows) and a Shortcut chip. The satellite restarts when the module set
  changed during its start.
- Wormholes and the Launcher run in a separate non elevated process, so drag
  and drop from Explorer works when AresToys runs as administrator.
- Themes, a full Italian localization with a language picker, a JSON backup
  and restore, autostart through Task Scheduler, update checks and optional
  automatic installs, and crash logs in `%LocalAppData%\AresToys-Data\Logs`.
- Licensed under PolyForm Noncommercial 1.0.0. The code is written from
  scratch and ShareX, PowerToys and the other projects in the README are
  listed as inspiration.

