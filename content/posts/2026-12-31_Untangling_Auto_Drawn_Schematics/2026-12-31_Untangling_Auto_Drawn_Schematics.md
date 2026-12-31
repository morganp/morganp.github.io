Title: Untangling auto-drawn schematics
Date: 2026-12-31
Category: Engineering
Tags: Schematics, Graph Layout, ELK, elkjs, Rust, Algorithms, Hardware
Slug: untangling-auto-drawn-schematics
Author: morganp
Summary: How software places blocks and routes wires in a Simulink-style schematic, and how to tell ELK, the Eclipse Layout Kernel, which parts it may move.
Status: published

I tried to follow one wire through a small schematic and lost it. The drawing had two blocks, 15 input and output tags, and 50 places where one wire crossed another.

[![Schematic with a bridge block on the left and a UART block on the right. Wires between them loop around the blocks and cross each other many times]({static}/images/Engineering/AutoSchematics/01-basic-layout-50-crossings-900w.png)]({static}/images/Engineering/AutoSchematics/01-basic-layout-50-crossings-HQ.png)

*The small block from a basic layered layout: 50 crossings.*

Nobody placed those blocks by hand. This is a Simulink-style schematic generated from a design: blocks with named pins, joined by wires that turn at right angles. A program chose every position, using one simple rule for each step of the drawing.

This post explains how such a program works, and how ELK (Eclipse Layout Kernel), a well-known open source layout library, reduces the 50 crossings to 3. It is for engineers who have never thought about graph drawing. In that field, a graph is a set of blocks (nodes) joined by wires (edges).

## Five steps to a layered drawing

Most tools for this kind of drawing use the layered method, often named after Kozo Sugiyama, who [introduced it with Tagawa and Toda in 1981](https://eclipse.dev/elk/reference/algorithms/org-eclipse-elk-layered.html). It splits one hard problem into five smaller ones.

1. **Break the loops.** If A feeds B and B feeds A, neither can come first. The engine temporarily reverses a few wires until no loop remains.

    [![Three blocks in a loop, A to B to C and back to A. In the second drawing the wire between C and A points the other way]({static}/images/Engineering/AutoSchematics/02a-break-the-loops-900w.png)]({static}/images/Engineering/AutoSchematics/02a-break-the-loops-HQ.png)

    *The dashed wire is reversed while the engine works. It gets its true direction back at the end.*

2. **Assign the columns.** Each block goes in a column to the right of the blocks that feed it.

    [![Four blocks with wires running left and up, then the same blocks in three columns with every wire running to the right]({static}/images/Engineering/AutoSchematics/02b-assign-the-columns-900w.png)]({static}/images/Engineering/AutoSchematics/02b-assign-the-columns-HQ.png)

    *A feeds B and C, and both feed D, so the blocks need three columns.*

3. **Order each column.** The engine moves blocks up and down within their columns to reduce crossings.

    [![Two drawings of the same six blocks in two columns. The first order gives three crossings, and the second order gives none]({static}/images/Engineering/AutoSchematics/02c-order-the-blocks-900w.png)]({static}/images/Engineering/AutoSchematics/02c-order-the-blocks-HQ.png)

    *The same blocks and wires, with a different order in each column.*

4. **Set the heights.** Blocks keep their order but shift vertically, so that more wires run straight.

    [![Five blocks in two columns. Moving D and E down makes both of their wires horizontal]({static}/images/Engineering/AutoSchematics/02d-set-the-heights-900w.png)]({static}/images/Engineering/AutoSchematics/02d-set-the-heights-HQ.png)

    *D and E move down to line up with B and C. The order in each column does not change.*

5. **Route the wires.** Each wire receives its horizontal and vertical pieces in the gaps between the columns.

    [![Blocks joined by sloping lines, then the same blocks joined by horizontal and vertical lines in the gap between the columns]({static}/images/Engineering/AutoSchematics/02e-route-the-wires-900w.png)]({static}/images/Engineering/AutoSchematics/02e-route-the-wires-HQ.png)

    *The dot marks a real connection, where one wire from A splits to reach C and D.*

Step 3 removes most of the tangle. A common method gives each block the average position of its neighbours in the previous column, then sorts the column by that number. The engine sweeps left to right, then right to left, and repeats while the count falls. Different starting orders give different results, so a patient engine tries several and keeps the best.

## Why schematics are harder than flow charts

A wire in a flow chart can touch a box anywhere. A wire in a schematic must end at a particular pin, and three problems follow.

- **Pins have a side and an order.** Two blocks in perfect positions still produce crossings if their pins are listed in opposite orders.
- **One wire goes to many places.** A clock or a reset can reach every block in the drawing.
- **Feedback is normal.** A request goes out and a response returns, so some wires must travel backwards.

ELK handles the first problem with port constraints, where a port is a pin. Each block has a setting that states how much freedom the engine has. These are the four most useful values.

| `elk.portConstraints` | What ELK may change |
| --- | --- |
| `FIXED_POS` | Nothing, each pin keeps its exact position |
| `FIXED_ORDER` | The spacing of the pins, but not their order |
| `FIXED_SIDE` | The order of the pins, but not their side |
| `FREE` | The side and the order |

The [paper behind this feature](https://rtsys.informatik.uni-kiel.de/~biblio/downloads/papers/jvlc13.pdf) comes from Kiel University. Its authors wanted to draw data flow diagrams, and they name circuit diagrams as another use.

[![Two blocks joined by wires a, b and c. With a fixed pin order two crossings appear, and with a free pin order there are none]({static}/images/Engineering/AutoSchematics/03-pin-order-900w.png)]({static}/images/Engineering/AutoSchematics/03-pin-order-HQ.png)

*Reordering the pins of block B removes both crossings without moving either block.*

## The rules of a basic layout

The basic layout in this post follows the five steps with one plain rule for each.

| Step | Rule in the basic layout |
| --- | --- |
| Break the loops | Follow the wires from block to block, and reverse any wire that returns to a block already on the path |
| Assign the columns | Put input tags in the first column, output tags in the last, and each block one column after the last block that feeds it |
| Order each column | Start from the order in the netlist, sort by average position for up to eight rounds, and keep the best result |
| Set the heights | Move each block towards the height that makes its wires level |
| Route the wires | Give each wire one vertical piece in each gap where it changes height |

Two limits matter most. The basic layout tries only one starting order, so it can settle on a poor one. It also never moves a pin, so any crossing caused by the pin order stays.

## Measuring the difference

I gave the basic layout and ELK the same 18 schematics: test cases, demo blocks and two open source RISC-V processor cores, PicoRV32 and darkriscv. ELK ran twice. The first run used `FIXED_POS`, which kept the pins of the basic layout. The second used `FIXED_SIDE`, which let ELK reorder them.

| Measure | Basic layout | ELK, pins in the same order | ELK, pins reordered |
| --- | --- | --- | --- |
| Crossings, all 18 | 21,454 | 10,725 | 7,149 |
| Schematics with fewer crossings than the basic layout | | 15 (2 equal, 1 more) | 16 (1 equal, 1 more) |
| Straight wire pieces | 5,166 | 3,561 | 3,702 |
| Total wire length | 1,439,273 | 1,819,215 | 1,732,437 |
| Crossings, the small block above | 50 | 15 | 6 |
| Crossings, PicoRV32 | 15,399 | 7,261 | 4,574 |
| Crossings, darkriscv | 3,880 | 2,477 | 2,138 |

*Counts exclude clocks and resets drawn as short stubs. The small block draws both as full wires, so its counts include them. Length is in drawing units.*

ELK halved the total without moving a pin. PicoRV32 supplies 72% of the crossings in the basic layout, so the total mostly describes one design. The second row is the fairer result: with the same pin order, ELK had fewer crossings on 15 of the 18.

ELK used more wire to get there, about 26% more with the same pin order.

I set the `thoroughness` option to 20 instead of the default 7, which makes ELK try more starting orders. At the default, the reordered small block has 12 crossings, not 6.

[![Two ELK drawings of the same schematic. Both put the UART block to the left of the bridge, and long wires run from the right of the bridge back underneath to the UART]({static}/images/Engineering/AutoSchematics/04-elk-15-and-6-crossings-900w.png)]({static}/images/Engineering/AutoSchematics/04-elk-15-and-6-crossings-HQ.png)

*The small block from ELK, first with the original pin order and then with the pins reordered.*

My first version of the 6-crossing picture contained diagonal wires, which a right-angle router should never produce. The drawing script had reused a graph that the previous run had already changed. The table gave no hint of the fault, and the picture showed it immediately.

## Fewer crossings can still read badly

Look at the position of `u_uart` in the ELK drawings. The bridge sends requests to that peripheral, yet ELK places it to the left of the bridge. The request leaves on the right, runs underneath, and arrives from the left. The count is lower, but the request now reads from right to left.

The cause is step 1. The request and the response form a loop, so ELK must reverse one of them. Nothing in the graph says which one matters to the reader, and ELK reversed the request.

ELK accepts that information too. A higher `priority.direction` on a wire asks ELK to keep it pointing in the direction of the drawing. I set it on the three request wires, `psel`, `penable` and `paddr`:

```json
{
  "id": "psel",
  "sources": ["bridge.psel"],
  "targets": ["uart.psel"],
  "layoutOptions": { "elk.layered.priority.direction": "10" }
}
```

[![ELK drawing with the bridge on the left and the UART on the right. Request wires run straight across, and response wires loop back above and below the bridge]({static}/images/Engineering/AutoSchematics/05-request-direction-3-crossings-900w.png)]({static}/images/Engineering/AutoSchematics/05-request-direction-3-crossings-HQ.png)

*The small block with the request wires given priority and the pins reordered: 3 crossings.*

The bridge returns to the left, the request reads from left to right, and only the response loops back. The drawing also improves by both measures. It has 3 crossings instead of 6, and about 30% less wire.

With the pins in their original order, the same setting also restores the direction. The count stays at 15.

That a constraint can lower the count seems wrong, but ELK does not search every possible drawing. Each step works from the result of the step before it, so a better choice in step 1 gives step 3 an easier problem.

Direction is only one part of a readable drawing. In the [HOLA study](https://ialab.it.monash.edu/~dwyer/papers/hola2015.pdf) of general network diagrams, people disliked both crossings and bends. They also valued symmetry and compactness, and many of their best-ranked drawings kept unnecessary bends. A crossing count is a useful measurement and an incomplete goal.

## Straighter wires with sliding pins

Crossings are not the only clutter. The 3-crossing drawing still has 48 right angles, counting each place where a wire turns or splits. Most of the input and output wires make two turns to reach a pin that is slightly too high or too low.

These corners come from step 4. A block moves as one piece, so a block with 12 pins on one side can line up only a few of them. ELK can also slide each pin along its side of the block. It needs two settings, the first on the whole graph:

```json
{ "elk.layered.nodePlacement.strategy": "NETWORK_SIMPLEX" }
```

The second goes on each block, next to its port constraint:

```json
{
  "elk.portConstraints": "FIXED_SIDE",
  "elk.layered.nodePlacement.networkSimplex.nodeFlexibility": "PORT_POSITION"
}
```

`NETWORK_SIMPLEX` is another method for step 4, which searches for heights that keep the wires short and straight. `PORT_POSITION` lets the pins take part in that search. With `FIXED_POS` it has no effect, because the pins may not move.

[![ELK drawing with the bridge on the left and the UART on the right. Most input and output wires run straight across to pins that are unevenly spaced along the bridge]({static}/images/Engineering/AutoSchematics/06-sliding-pins-26-right-angles-900w.png)]({static}/images/Engineering/AutoSchematics/06-sliding-pins-26-right-angles-HQ.png)

*The same block with sliding pins: 3 crossings and 26 right angles.*

| Measure, the small block | Basic layout | ELK, request priority | ELK, request priority and sliding pins |
| --- | --- | --- | --- |
| Crossings | 50 | 3 | 3 |
| Right angles | 70 | 48 | 26 |
| Wire length | 5,746 | 4,473 | 3,134 |

The pins are no longer evenly spaced, and some land on the corner of a block. Draw each outline slightly taller than the block in ELK, to leave room for the pin names.

One combination fails. Nine of the 18 schematics contain a block with a wire from its own output back to its own input. With `FIXED_SIDE` and sliding pins, elkjs and elk-rs both crashed on all nine.

For those schematics, use `FIXED_ORDER`, which keeps the pin order but still lets the pins slide. ELK then finishes, but it draws the ends of each looping wire at the old pin height, which leaves a slanted line. To repair it, move the bend next to the pin to the height of the pin.

With `FIXED_ORDER` and this repair, 14 of the 18 schematics had fewer right angles than with `FIXED_POS`, and the total wire length fell by 27%. The two processor cores had more right angles, so compare both drawings before you use sliding pins on a large design.

## Choosing a version of ELK

ELK is written in Java. [elkjs](https://github.com/kieler/elkjs) is the JavaScript version, and [elk-rs](https://github.com/openedges/elk-rs) is an independent port to Rust. I timed the last two on the same 18 schematics.

| Version | All 18 schematics | PicoRV32 only |
| --- | --- | --- |
| elk-rs 0.12.7 | 81 ms | 24 ms |
| elkjs 0.12.2 | 5.6 s | 2.2 s |

*Median times on an Apple M1, with pins in the same order and `thoroughness` at 20. The first column adds up the 18 medians.*

Both gave the same totals for crossings, wire pieces and wire length. Treat the times as rough figures, because the computer was busy with other work. I did not time the Java version.

- **In a web page:** use elkjs. It calculates positions only, so you draw the result yourself.
- **For a netlist from Yosys, the open source synthesis tool:** use [netlistsvg](https://github.com/nturley/netlistsvg), which draws an SVG schematic and uses elkjs for the layout.
- **In a Rust program, or for large schematics:** try elk-rs.

Start with three decisions: whether the pins may change order, whether they may slide, and which wires must read from left to right. Then draw the result and follow one wire through it.
