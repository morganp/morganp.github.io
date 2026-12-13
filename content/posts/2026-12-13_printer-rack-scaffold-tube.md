Title: Building a 3D printer rack from scaffold tube
Date: 2026-12-13
Category: Hardware & Homelab
Tags: 3D printing, Scaffold tube, Interclamp, Workshop
Author: morganp
Status: published
Summary: A three-shelf 3D printer rack built from 26.9 mm galvanised scaffold tube and Interclamp-style fittings, with the parts list, cost and cut list.
Slug: printer-rack-scaffold-tube

This post describes a three-shelf rack for 3D printers, built from 26.9 mm galvanised scaffold tube and clamp fittings. It lists the parts, the cost and the cut list, and it covers the printed accessories that fit the same tube. It suits anyone planning a workshop shelf unit who wants a frame that is cut to size and bolted together without welding.

[![Sketch of the scaffold tube rack: four vertical poles on round feet, joined by a rectangular frame at the bottom, middle and top, with an oak shelf and a Bambu Lab A1 mini on the middle frame]({static}/images/Homelab/PrinterRack/01-rack-900w.png)]({static}/images/Homelab/PrinterRack/01-rack-HQ.png)

## Why scaffold tube for a printer rack

Galvanised scaffold tube comes in standard sizes, and the supplier cuts it to length. The Interclamp-style fittings clamp onto the tube with an Allen key, so the frame needs no welding and no drilling of the tube. Changing a length means ordering or cutting a new tube, not rebuilding the frame.

The tube is 26.9 mm outside diameter (OD), which is 3/4 in nominal bore. That single diameter also suits printed parts. The same 26.9 mm tube carries the printed filament rack saddle and a push-on cardboard clip, covered below.

The rack first carried a Bambu Lab A1 mini on an oak shelf at the middle level. The shelf then moved to the lower level to make room for a Bambu Lab H3C.

The rack holds one printer. The first load was the A1 mini plus 1 kg of filament. The H3C setup carries 9 kg of filament. Both loads sit far below the capacity of the shelf, because the structure can carry over 100 kg.

## Parts and cost

The order came from The Metal Store (themetalstore.co.uk), order 853839.

| Item | Reference | Quantity |
|------|-----------|----------|
| Galvanised tube, 26.9 mm OD, cut to size | n/a | 16 lengths (see the cut list) |
| Mild steel 3-way through fitting | 116 | 12 |
| Wall plate | 131 | 4 |
| Single-lugged bracket | 199 | 8 |
| Interclamp Allen key | 301 | 1 |

The order cost £144.68 including delivery and VAT.

| Line | Amount |
|------|--------|
| Subtotal | £106.82 |
| Delivery | £13.75 |
| VAT | £24.11 |
| Total | £144.68 |

## Cut list

The rack has three shelf levels. Each level uses 2 width rails and 2 depth rails, which gives 6 of each. The 4 uprights run the full height.

| Part | Quantity | Length |
|------|----------|--------|
| Uprights | 4 | 1345 mm |
| Width rails | 6 | 648 mm |
| Depth rails | 6 | 558 mm |

## Assembly notes

The 12 through fittings join the uprights and rails. Each upright carries one fitting per shelf level, which gives 4 uprights times 3 levels. The 4 wall plates fix the frame to the wall. The 8 single-lugged brackets carry the shelves.

The shelf is oak. Tighten every fitting with the Interclamp Allen key.

## Printed accessories that fit the same tube

Two printed parts use the 26.9 mm tube.

- The OpenSCAD filament rack saddle, in the repository `morganp/OpenSCAD_filament_rack`. The `pipe_od` parameter is set to 27 after a real fit test.
- A push-on cardboard clip with a 27.3 mm bore.
