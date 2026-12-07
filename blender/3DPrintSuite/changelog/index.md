---
layout: doc
theme: blender
title: "3D Print Suite Changelog"
hero_title: "3D Print Suite"
hero_sub: "Changelog"
crumbs:
  - name: "Home"
    url: "/"
  - name: "Blender"
    url: "/blender/"
  - name: "3D Print Suite"
    url: "/blender/3DPrintSuite/"
  - name: "Changelog"
---

## 0.1.0 (2026-11-24)

First public version of the add-on, built up over several weeks.

### Added

- Print Suite tab in the 3D viewport sidebar, one panel with sections for Prepare, Bed, Supports, Segment, Cut and Export. It can also open in a window of its own.
- Live overhang display and designed-in support fins, with Detail Auto as the default. Supports can also be placed by hand as in a resin slicer and joined into trees, with Points on Overhangs, Join Bases and a preview before anything is built.
- Plane Cut (made with the Manifold boolean), line cuts and profile cuts drawn from the view at any angle, grid cut, Recut and Separate Pieces. The cut plane is an object you move with G and turn with R.
- Pins and magnet pockets: Auto Pins (also on curved cuts), pins and magnets picked with a click, magnets between parts that are not cut, linked Mirror.
- Split by Material, with colour regions kept together, for painted 3MF imports.
- Union Shells, Patch Holes (closes rims and C arcs, with live preview) and Plane Cut that closes open parts on the plane.
- Quad Remesh of a whole mesh or by parts, quad keeping Unwrap and Bake.
- Everything the 3D Print Toolbox does, rewritten and faster, so the Toolbox can be disabled: checks, Make Manifold, printer presets (Bambu Lab A1 included), Scale to Fit, Lay Flat, Drop to Bed, Hollow.
- Export to STL, PLY, OBJ and 3MF, with 3MF parts grouped with their supports and filament slots kept.

### Changed

- Cuts on big meshes are about four times faster, with unchanged results.
- Export scale now matches the 3D Print Toolbox: Scene Scale is off by default and 3MF follows it.
- Steadier resin supports and faster support fins.
