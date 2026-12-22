Title: Kemper Player vs Profiler
Date: 2026-12-22
Category: Music
Tags: Guitar, Bass, Gear, Kemper, Amp Modelling
Slug: kemper-player-vs-profiler
Author: morganp
Summary: How the Kemper Profiler Player compares with the Profiler Head, Rack and Native plugin: upgrade levels, effects, profiling, connections and price.
Status: published

This post compares the Kemper Profiler Player with the Profiler Head and Rack, and with the Profiler Native software, for guitarists and bassists deciding whether the small box does enough. It covers amp tones, the paid upgrade levels, profile creation and connections.

<!-- PELICAN_END_SUMMARY -->

[![Illustration of the compact Kemper Profiler Player floor unit beside the larger Profiler Head]({static}/images/Music/KemperPlayer/01-hero-900w.png)]({static}/images/Music/KemperPlayer/01-hero-HQ.png)

## The short answer

A Player with both upgrades runs the same amp section and the same number of effects as a Head or Rack. The differences are mostly sockets: the larger units have an effects loop, more control inputs and digital audio connections.

| Model | Price (Kemper UK shop, December 2026) |
|---|---|
| Player (Level I) | £346 |
| Player with Level II | £455 |
| Player with Levels II and III | £576 |
| Profiler Head MK 2 | £903 |
| Profiler Rack MK 2 | £995 |
| Profiler Native (software only) | £166 offer, £208 regular |

The upgrades are software, bought separately and applied to the Player you already own. Levels II and III cost £109 and £125 one at a time, or £230 as a bundle. An applied upgrade cannot be refunded. Profiler Native also needs a computer and an audio interface.

## Amp tones and Rig compatibility

Kemper states that the Player's amp section sounds identical to the amp section of the larger Profilers. It loads any amp profile made for them, including Liquid Profiles, which add the original amp's tone stack and gain behaviour to the capture.

A Kemper Rig is a complete saved sound: amp, cabinet and effects. Rigs move from a Player to a larger Profiler without limits. Moving them the other way depends on the upgrade level:

- **Level I and II:** effects in modules A, B, DLY and REV carry over if the Player has that effect type. The other modules are dropped.
- **Level III:** Rigs import one for one, apart from effects loops.

## What the Player upgrades unlock

Flexible effect modules are the slots you can fill with any effect type. Level II adds effect types, and Level III adds modules. Level III also raises Rig storage on the Player from 50 to 625.

| Feature | Player Level I | Player Level II | Player Level III | Head / Rack MK 2 | Native |
|---|---|---|---|---|---|
| Modules before the amp | 2 (A, B) | 2 (A, B) | 4 (A, B, C, D) | 4 (A, B, C, D) | 4 (A, B, C, D) |
| Modules after the amp | 2 (DLY, REV) | 2 (DLY, REV) | 4 (X, MOD, DLY, REV) | 4 (X, MOD, DLY, REV) | 4 (X, MOD, DLY, REV) |
| **Flexible effects at once** | **4** | **4** | **8** | **8** | **8** |
| Fixed effects | 8 | 8 | 8 | 8 | 8 |
| Effect types | 38 | All 91 | All 91 | All 91, plus effects loops | All, apart from effects loops |
| Factory effect presets | 199 | 441 | 441 | 441 | Not stated |
| Parallel path | No | No | Yes | Yes | Yes |
| Looper | No | No | Yes | Yes | No |

```dot
digraph chain {
    rankdir=LR
    nodesep=0.2
    ranksep=0.2
    node [fontname="monospace" fontsize=11 shape=box style=filled fillcolor="#F5F2EC" color="#2D2D2D" width=0.5]
    edge [color="#4A4A4A" arrowsize=0.6]

    in [label="Input"]
    A
    B
    C [fillcolor="#E07820"]
    D [fillcolor="#E07820"]
    stack [label="Amp\n+ cab" fillcolor="#7B35C2" fontcolor="white"]
    X [fillcolor="#E07820"]
    MOD [fillcolor="#E07820"]
    DLY
    REV
    out [label="Output"]

    in -> A -> B -> C -> D -> stack -> X -> MOD -> DLY -> REV -> out
}
```

*Flexible effect modules. Orange modules need Level III on a Player and come as standard on a Head or Rack. Fixed effects are not shown.*

Fixed effects sit at set positions and do not use up a flexible module. Every Player level has them, as do the MK 2 Profilers. MK 1 Profilers have none.

- **Before the amp:** transpose, palm noise gate, compressor, pure booster, wah and vintage chorus.
- **After the amp:** double tracker and air chorus.

On a Level III Player or an MK 2 unit, the looper records up to 120 seconds at half speed with its position set to the input, or 60 seconds at the output.

## Creating profiles

A profile is a capture of a real amp's sound. OS (operating system) 14 lets the Player create profiles as well as play them, at every upgrade level. It uses Profiling 2.0, the newer and higher resolution capture method, the same as the MK 2 units.

The Player needs Rig Manager, Kemper's editor software, running on Windows or macOS to do this. It has no dedicated return input, so the guitar socket does that job:

1. Connect the Player to Rig Manager and open the Profiling Assistant.
2. Connect monitors to the Main Output or the left Monitor Output, or use headphones.
3. Plug your guitar lead into the reference amp's input and dial in the sound to capture.
4. Connect the microphone to the Player's instrument input. The input is TS (tip and sleeve) unbalanced, so an XLR (balanced three-pin) microphone lead may need an adapter.
5. Run a lead from the right Monitor Output to the reference amp's input.
6. Press "Start Profiling", then save the result.

A DI (direct injection) box can replace the microphone for a profile without a cabinet. The Head and Rack have a dedicated return input, so there is less cable swapping. MK 1 units can play Profiling 2.0 profiles in standard quality but cannot create them.

## Inputs, outputs and control

| Connection | Player | Head / Rack MK 2 |
|---|---|---|
| Main Output (XLR) | Mono, or stereo with an adapter | Stereo |
| Monitor Output | Stereo | Stereo |
| Headphones | Yes | Yes |
| Effects loop | No | Yes, mono or stereo |
| Dedicated return and alternative inputs | No | Yes |
| S/PDIF (digital audio) in and out | No | Yes |
| USB audio channels | 8 | 8 |
| Pedal inputs | 1 | 2 |
| MIDI (Musical Instrument Digital Interface) | Over USB | 5-pin sockets and USB |
| Network | Wi-Fi | Ethernet |
| Bluetooth audio playback | Yes | No |
| Built-in power amp option | No | Yes, PowerHead and PowerRack |

The single pedal input takes one expression pedal, or a single or dual foot switch. Traditional 5-pin MIDI controllers need a USB to MIDI adapter on the Player.

The Player also weighs 1.11 kg against 5.32 kg for the Head and 5.00 kg for the Rack.

## Profiler Native

Profiler Native is the Profiler sound engine as software for macOS and Windows. It runs as a standalone app, or as an AU, VST3, CLAP or AAX plugin inside a DAW (digital audio workstation). It plays every profile generation, including Liquid Profiles and Profiling 2.0, and shares Rigs with the hardware without conversion.

Its signal chain matches the Head and Rack: eight flexible modules, both fixed effect blocks and the parallel path. It does not include:

- **Profile creation:** this needs Profiler hardware.
- **Effects loop:** the plugin has no loop module.
- **Performance Mode:** use several plugin instances in a DAW instead.

A licence covers two computers and needs an internet check every 30 days. A 10 day trial has no feature limits. Until 4 January 2027, Kemper offers Native for €99 with a new Profiler or Player bought from 12 October 2026, and €149 to owners of earlier units. The new customer offer is €199.

### Adding an effects loop with an audio interface

A DAW can add the loop that the plugin lacks. A Focusrite Scarlett 4i4 has two spare line outputs and two spare line inputs, enough for a stereo loop beside the guitar input and monitors:

1. Load one Native instance with the pre-amp effects, amp and cabinet.
2. Add the DAW's hardware insert, using line outputs 3 and 4 and line inputs 3 and 4.
3. Load a second instance after the insert, with its amp and cabinet switched off, for delay and reverb.

```dot
digraph loop {
    rankdir=LR
    nodesep=0.3
    ranksep=0.3
    node [fontname="monospace" fontsize=11 shape=box style=filled fillcolor="#F5F2EC" color="#2D2D2D"]
    edge [color="#4A4A4A" arrowsize=0.6]

    guitar [label="Guitar"]
    one [label="Native 1\neffects, amp, cab" fillcolor="#7B35C2" fontcolor="white"]
    pedals [label="Outboard pedals\nvia 4i4 line out/in" fillcolor="#E07820"]
    two [label="Native 2\ndelay, reverb" fillcolor="#7B35C2" fontcolor="white"]
    mon [label="Monitors"]

    guitar -> one -> pedals -> two -> mon
}
```

Line outputs are hotter than most pedals expect, so turn down the send level or use a reamp box. The round trip through the interface also adds latency. The standalone app cannot do this, because it has no hardware insert. Without a loop, a two-channel interface such as the Scarlett 2i2 is enough.

## Which one to buy

- **Pedalboard or gig bag rig:** Player. Add Level III if your sounds need more than two flexible effects on either side of the amp.
- **Home practice without a computer:** Player. It also works as a USB audio interface when you do record.
- **Existing pedals in an effects loop:** Head or Rack. No Player upgrade adds a loop.
- **Recording and practice at a computer:** Native. It costs the least if you already own a suitable audio interface, and a DAW with a Scarlett 4i4 adds a stereo loop.
- **Studio rack with digital connections:** Rack, for S/PDIF and 5-pin MIDI.
- **Driving a passive guitar cabinet from one box:** PowerHead or PowerRack. A Player needs an external power amp or a powered cabinet.

Buying the Player now and adding levels later costs little extra: £580 with the upgrades bought one at a time, against £576 with the bundle.

## References

- [PROFILER Player](https://www.kemper-amps.com/store/uk/profiler-player.html)
- [Player upgrade to Levels II and III](https://www.kemper-amps.com/store/uk/profiler-player-upgrade-3.html)
- [PROFILER Head and Rack](https://www.kemper-amps.com/store/uk/profiler-head-rack.html)
- [PROFILER Native](https://www.kemper-amps.com/store/uk/profiler-native.html)
- [Technical specifications](https://www.kemper-amps.com/profiler/technical-specifications)
- [Manuals: Main Manual 14.2, Main Manual for PROFILER Player 14.2 and Profiler Native User Manual](https://www.kemper-amps.com/downloads/5/User-Manuals)
