---
layout: doc
theme: blender
title: "3D Print Suite Documentation"
hero_title: "3D Print Suite"
hero_sub: "Documentation"
crumbs:
  - name: "Home"
    url: "/"
  - name: "Blender"
    url: "/blender/"
  - name: "3D Print Suite"
    url: "/blender/3DPrintSuite/"
  - name: "Documentation"
---

# 3D Print Suite

**Prepare parts for FDM printing without leaving Blender.** Live overhangs, support fins and
supports placed by hand, splitting a part by colour or along a plane into closed pieces that
key into each other, the printer's build volume, mesh checks and repair, and export in
millimetres.

> 3D Print Suite is not on sale yet. This manual describes version 0.1.0 and will follow the
> add-on as it changes.

- [Requirements](#requirements)
- [Installing](#installing)
- [The Print Suite tab](#the-print-suite-tab)
- [Prepare: clean up and check](#prepare-clean-up-and-check)
- [Bed: the printer and the part on it](#bed-the-printer-and-the-part-on-it)
- [Supports](#supports)
- [Cut: splitting a part](#cut-splitting-a-part)
- [Export](#export)
- [Segment: finding the parts by itself](#segment-finding-the-parts-by-itself)
- [Coming from the 3D Print Toolbox](#coming-from-the-3d-print-toolbox)

## Requirements

- Blender **4.2 or later**, including 5.x.
- Windows, macOS (Apple Silicon and Intel) or Linux. On Linux everything works except
  Add Support Fins, which needs an engine that has no Linux build yet; the add-on says so when
  you press it.
- Optional: the **3MF Import/Export** add-on, for 3MF export and for opening painted 3MF projects.

## Installing

1. Download the zip for your platform.
2. In Blender, **Edit > Preferences > Get Extensions**, open the menu at the top right and choose
   **Install from Disk...**, then pick the zip.
3. Open the 3D Viewport sidebar (**N**) and select the **Print Suite** tab.

Everything works in **millimetres** whatever your scene unit is: sizes, distances and exports.

## The Print Suite tab

The tab has one row of sections:

| Section | What it is for |
|---|---|
| **Prepare** | Clean up the mesh and check it before printing. |
| **Bed** | The printer, and the part on its bed: fit, lay flat, scale. |
| **Supports** | Overhangs, automatic support fins, supports by hand, bases. |
| **Cut** | Cut into parts along a plane, a drawn line or by colour; pins and magnets. |
| **Export** | Write the parts for the slicer. |
| **Segment** | Let the add-on find the parts of a model by itself, fix them by hand, and split it. |

Each section shows its buttons first and folds its settings away underneath. Adding a cut plane
or a pin, or drawing a line, switches the tab to Cut by itself.

## Prepare: clean up and check

### Clean Up

- **Make Manifold** closes the mesh so a slicer reads it as a solid. It first welds vertices that
  are closer than the merge distance (in mm) and repairs edges that meet in the middle of another
  edge, then fills what is left open. It works on every selected mesh and reports, per object,
  whether it ended closed and what it added or removed. Where the surface pinches to a single
  point or an edge is shared by three faces, that spot is cut out and filled again.
- **Clean Distorted** fixes faces that bend too far out of their own plane (the angle is the
  setting beside it).
- **Union Shells** fuses shells that pass into each other, as joining overlapping objects with
  Ctrl+J leaves them, into one solid. Colours are kept. Thickness checks, pins and cuts then work
  on a real surface.

### Hole Patching

**Select Rims** selects the edges around every hole, so you can see what will be filled.
**Patch Holes** fills them.

### Check

**Check All** looks at every selected object as it will be printed, with its modifiers applied:
open or badly joined edges, faces that cut through each other, faces and edges of zero size,
distorted faces, walls that are too thin, sharp edges. **Measure** gives the volume, the surface
area and the size of each selected mesh.

- Results are drawn in the viewport, in Object Mode too. Each result has a button to show or hide
  it, and **Select** selects those faces when the modifiers left the mesh's topology unchanged.
- **Min Wall (mm)** is the thinnest wall you accept. The eye button beside it draws thickness as a
  heat map: red below the minimum, yellow up to twice it.
- When the result for intersecting shells comes up, it offers **Union Shells** directly.

## Bed: the printer and the part on it

### Printer

Choose a printer preset, or set the build volume yourself: X, Y and Z separately, or a round bed
with a diameter. The **+** button saves the current one as a preset (the Bambu Lab A1 ships).
The volume is drawn in the viewport and turns **red while a part sticks out of it**.

- **Scale to Fit** scales every selected part by the same factor, so an assembly keeps its
  proportions.
- **Turn to Fit** finds the smallest turn about Z that makes the part fit.

### On the Bed

Every one of these ends with the part resting on the bed.

- **Lay Flat**: click a face, and the part turns so that face lies on the bed. Esc cancels.
- **Selected Faces Down** (in Edit Mode): the selected faces go down onto the bed.
- **Drop to Bed**: moves the part down until it touches the bed, without turning it.
- **Scale to Volume**: scales the part to a volume in cm³.
- **Hollow**: makes the part hollow with a wall of the thickness you choose (in mm); a smaller
  voxel size keeps finer detail.

## Supports

### Overhangs

Faces steeper than the overhang angle are coloured **live** while you edit the model. The eye
button turns the colouring on and off.

### Automatic Support Fins

**Auto Add Support Fins** builds thin walls under the overhangs, designed to be printed with the
part and snapped off afterwards. The engine is the open source
[Support Fins](https://github.com/gittrahan/support-fins) by gittrahan.

- **Detail** set to **Auto** uses the Standard engine, and switches to **Miniature** when Standard
  builds nothing because the overhangs are too small, or misses too much of them. Miniature makes
  smaller fins, closer together: small parts get supported too.
- Where a rounded surface starts in the air (the bottom of a ball between two rows of fins), a
  post is added under its lowest point.
- The fins are a **blue see-through preview** until you press **Build**. A preview is hidden
  from export, so you can leave it in the scene while you work.
- Once fins exist, the same button reads **Auto Update Support Fins** and makes them again for
  the part as it is now.

### Supports by Hand

Like the supports of a resin slicer.

1. Press **Place Supports**, then click wherever the part needs holding up. Enter finishes.
   Each click is its own undo step; Ctrl+click or X removes a point.
2. From each point a thin tip leaves the part, tilted no more than the overhang angle. Tips close
   to each other join into trees, and every trunk goes down to a pad on the bed, leaning or
   stepping aside where the part is in the way. A trunk never stands on the part.
3. **Auto Place on Overhangs** spreads points over the overhangs, one every **Spacing** mm, lowest
   first. With **Where Fins Miss** it only places them where the support fins do not reach.
   Points no support can reach are drawn red.
4. Points can be moved with G and mirrored like pins.
5. **Build Supports** turns them into one solid object beside the part.

### Join Bases

Ties the feet on the bed together, the pads, the fins' feet and, with **Part Too**, the part's
own footprint: with bars (the shortest set that joins them all) or with one raft under them.
Like the fins, the base is a preview until **Build**, and **Auto Update** remakes it when what it
ties changes.

## Cut: splitting a part

Every cut makes **closed** parts, ready to print. The original object is hidden, never changed.

### Along a plane

1. **Add Cut Plane** adds the plane. Move it with **G** and turn it with **R** like any object;
   the X, Y and Z buttons square it to an axis. Its arrow points from part A to part B.
2. **Plane Cut** cuts the part in two and closes both sides. A hollow part gets a ring rather
   than a disc.

### Along a line you draw

- **Draw Profile** draws the cut on the screen, through the part as you see it. One stretch makes
  a cut plane; more stretches make a profile, and the two parts key into each other along it.
  A profile cuts only where you drew it: a line across one leg of a figure cuts that leg and not
  the other.
- **Draw Line**: click points on the surface all the way round the piece to cut off. Enter, or a
  click on the first point, closes the line; Backspace takes a point back; Esc cancels. The view
  moves as usual meanwhile. **Cut Along Line** then cuts along it: A is the smaller side, B the
  rest, both closed.

### By colour

**Split by Material** makes one closed part per material region, or per group of regions you
keep together.

- **Keep Together**: choose the regions that stay in one part with **Pick Regions** (click them
  in the viewport, Enter joins them), from the faces selected in Edit Mode, or by ticking
  materials. The **orange lines** are where the cut will go, and only there go the connectors.
- A painted 3MF opened with **Import Painted 3MF**, or with the 3MF add-on's Import Materials,
  arrives with one material per filament, so it splits by colour.
- **Min Region** (1 mm² by default): smaller regions join the colour around them, which is
  usually painting noise.

### Pins

Pins hold the parts in place when you glue them.

- **Add Pin** adds one; G moves it, R turns it, S sizes it. Click a pin in the viewport to select
  it.
- **Auto Pins** lays pins out on every surface the cut will make: one in the middle of a round
  section, two or three along a long one, none wider than 40% of the section. They are ordinary
  pins, to move or remove before cutting.
- With no pins, the **Auto Connector** setting decides what the cut gets.
- A pin that does not fit is left out and named in the report.

### Magnets

**Add Magnet** and **Auto Magnets** place magnets the same way as pins. They become pockets in
part A, B or both: round or bar, from a preset (3 × 1 to 10 × 3 mm, and 20 × 6 × 2 and
60 × 10 × 3 bars) or a custom size, enlarged by **Clearance** and made a little deeper by
**Extra Depth**. A pocket with no room is left out and named.

### Joining parts that are not cut

For a lid and its box, or any two parts that touch:

1. Select both and press **Find Contact**. It finds where they touch, or uses the faces selected
   in Edit Mode, or a flat plane across them.
2. Place magnets on it as on a cut.
3. **Cut Magnet Pockets** cuts the pockets into both parts. UVs and colours are kept.

### Mirror

**Mirror X, Y or Z** copies the selected pins, magnets or support points across the middle of the
cut. Mirroring across X and then Y gives one in each corner. A copy stays the mirror image of
its original: move, turn or resize either and the other follows, until **Unlink Mirror**.

## Export

**Export** writes the selected parts as **STL, PLY or OBJ**, always in millimetres, or as **3MF**
through the 3MF Import/Export add-on. Previews (fins, supports and bases not yet built) are left
out.

Parts that came from a painted 3MF project, and the parts cut from them, keep the project's
filament slots, colours and types in the 3MF, so the AMS mapping in Bambu Studio is the
original's.

## Segment: finding the parts by itself

For a model that arrives as one piece and should be printed as several.

1. **Analyze Model** reads the part's thickness and shape; **Analyze By Creases** reads its folds
   instead, which suits panels (a vehicle, a CAD import).
2. The **Parts** slider sets how many parts you want, live.
3. Fix the result by hand: **Pick & Merge**, the **Merge Brush**, **Merge Lasso** and **Merge Box**
   (Ctrl erases, Enter applies, Esc cancels), or split one part on its own with
   **Pick Region To Split**.
4. **Refine Boundaries** slides the borders onto the creases of the full mesh.
5. **Split Into Parts** makes one object per part, or **Bake To Materials** gives each part a
   material, ready for Split by Material. **Explode** pulls the parts apart to look at them.

The analysis and every edit are saved in the `.blend`.

## Coming from the 3D Print Toolbox

Everything the 3D Print Toolbox (1.1.3) does is in the Print Suite tab, so the Toolbox can be
disabled. Both can also stay enabled together: they share no names.

What changes:

- Checks run on **every selected object**, as printed with modifiers, not only on the base mesh of
  the active one, and they are drawn in Object Mode too.
- Make Manifold and Clean Distorted work on every selected mesh and say per object what they did.
- Scale to Bounds is replaced by **Scale to Fit** and **Turn to Fit**, which handle rotated
  objects correctly.
- Export is always in millimetres, and 3MF keeps a painted project's filaments.
