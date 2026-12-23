Title: I2S and DSP audio formats
Date: 2026-12-23
Category: Engineering
Tags: I2S, TDM, Audio, DAC, ADC, WaveDrom, Embedded, Hardware
Slug: i2s-dsp-audio-formats
Author: Morgan Prior
Summary: How I2S, left-justified, right-justified, DSP and TDM formats place audio samples on the wire, and how sample values map to volts.
Status: published

This post compares the serial audio formats used to feed a DAC (digital to analogue converter) or to read an ADC (analogue to digital converter). It is for engineers who connect a converter or codec to a microcontroller, SoC (System on Chip) or FPGA (field programmable gate array).

All of these formats carry the same binary samples. They differ in the position of those bits relative to the frame signal.

## Wires and clock rates

A serial audio link uses three signals, plus an optional fourth.

| Signal | Other names | Purpose |
|--------|-------------|---------|
| BCLK | SCK, bit clock | One cycle per data bit |
| LRCLK | Left/right clock, WS (word select), FSYNC, frame sync | Marks the start of each sample frame |
| SDATA | SD, DIN, DOUT | Serial sample data, one direction per wire |
| MCLK | SCK on some parts, system clock | Faster clock that some converters need internally |

For a DAC, SDATA travels from the processor to the converter. For an ADC, it travels from the converter to the processor. The clock direction is a separate choice. The clock manager drives BCLK and LRCLK, and the subordinate receives them. Older documents call these roles master and slave.

A frame holds one sample for every channel. The frame rate therefore equals the sample rate. Each channel occupies a slot, and the sample inside the slot can be shorter than the slot. A 24-bit sample in a 32-bit slot leaves eight spare bits. Samples are two's complement and travel with the MSB (most significant bit) first.

The minimum bit clock frequency is:

`BCLK = fs × channels × bit depth`

Here `fs` is the sample rate, with 2 channels for stereo and a bit depth of 32 bits, so the minimum BCLK is 64 × fs.

| Sample rate (fs) | BCLK (64 × fs) | MCLK (256 × fs) |
|-------------|------------------|-------------------|
| 44.1 kHz | 2.8224 MHz | 11.2896 MHz |
| 48 kHz | 3.072 MHz | 12.288 MHz |
| 96 kHz | 6.144 MHz | 24.576 MHz |

The MCLK ratio varies between parts, so take it from the converter datasheet.

## Sample values and full scale

This section covers the meaning of a sample value and the voltage it produces.

### Number format

Converters normally treat a sample as a signed fraction: one sign bit, and every other bit fractional. For 24-bit audio, this format is Q1.23 in ARM notation, which counts the sign bit as an integer bit. It is Q0.23 in Texas Instruments notation, which does not count the sign bit.

The range is -1.0 to +1.0 minus one LSB (least significant bit). With 23 fractional bits, one LSB is `2^-23`, about 0.000000119. The maximum value is therefore `1 - 2^-23`. The value -1.0 is reachable, but +1.0 is not.

### Mapping to volts

Digital full scale maps to the full-scale voltage of the converter and its output amplifier. The datasheet gives this voltage, often as an RMS (root mean square) value. A DAC with a 1 Vrms output produces a full-scale sine wave that peaks at +1.414 V and -1.414 V around its bias point.

Going from a value of 1.0 to 1.414 V looks like a gain of 3 dB, but it is not a gain. It compares a unitless number with a voltage. The figure of 1.414 V per unit is a scale factor.

| 24-bit code (hex) | 24-bit code (decimal) | Peak level | Output of a 1 Vrms DAC |
|-------------|-------|------------|------------------------|
| `0x7FFFFF` | +0.99999988 | 0 dBFS | +1.414 V |
| `0x400000` | +0.5 | -6 dBFS | +0.707 V |
| `0x000001` | +0.00000012 | -138 dBFS | +0.17 µV |
| `0x000000` | 0 | silence | 0 V |
| `0xC00000` | -0.5 | -6 dBFS | -0.707 V |
| `0x800000` | -1.0 | 0 dBFS | -1.414 V |

The voltages are ideal values. Noise in a real converter hides the smallest steps.

### dBFS and dBV

dBFS (decibels relative to full scale) states a level relative to the full-scale output. In the convention of the AES17 standard from the Audio Engineering Society, 0 dBFS is the level of a full-scale sine wave. Some analysis tools use a full-scale square wave as the RMS reference, and report the same sine wave as -3 dBFS.

To convert to dBV (decibels relative to 1 Vrms), add the full-scale output level in dBV to the AES17 dBFS figure. With a 1 Vrms output, 0 dBFS equals 0 dBV. With a 2 Vrms output, 0 dBFS equals +6 dBV.

An ADC applies the same mapping in reverse. An input larger than the full-scale voltage clips at the largest or smallest code.

## I2S

I2S (Inter-IC Sound) comes from Philips. LRCLK is low for the left channel and high for the right. The MSB appears one BCLK cycle after the LRCLK edge. The transmitter changes SDATA on the falling edge of BCLK, and the receiver samples it on the rising edge.

The diagrams in this post use 8-bit samples for readability. `L7` is the left MSB and `R0` is the right LSB.

```wavedrom
{ "signal": [
    { "name": "BCLK",  "wave": "n................." },
    { "name": "LRCLK", "wave": "10.......1.......0" },
    { "name": "SDATA", "wave": "==================", "data": ["R1","R0","L7","L6","L5","L4","L3","L2","L1","L0","R7","R6","R5","R4","R3","R2","R1","R0"] }
  ],
  "head": { "text": "I2S: MSB one BCLK after the LRCLK edge" }
}
```

When the sample fills the slot, the last bit of each channel arrives after LRCLK has changed.

## Left-justified and right-justified

These two formats differ in the end of the slot that holds the sample.

### Left-justified

Left-justified data starts on the LRCLK edge, with no delay. LRCLK is usually high for the left channel, the opposite polarity to I2S.

```wavedrom
{ "signal": [
    { "name": "BCLK",  "wave": "n................." },
    { "name": "LRCLK", "wave": "01.......0.......1" },
    { "name": "SDATA", "wave": "==================", "data": ["R0","L7","L6","L5","L4","L3","L2","L1","L0","R7","R6","R5","R4","R3","R2","R1","R0","L7"] }
  ],
  "head": { "text": "Left-justified: MSB on the LRCLK edge" }
}
```

In this packed form the sample fills the slot, so the only differences from I2S are the one-bit delay and the LRCLK polarity. A faster BCLK gives longer slots. The following diagram shows 8-bit samples in 12-bit slots, with the spare bits after each sample.

```wavedrom
{ "signal": [
    { "name": "BCLK",  "wave": "n........................." },
    { "name": "LRCLK", "wave": "01...........0...........1" },
    { "name": "SDATA", "wave": "x========x...========x...=", "data": ["L7","L6","L5","L4","L3","L2","L1","L0","R7","R6","R5","R4","R3","R2","R1","R0","L7"] }
  ],
  "head": { "text": "Left-justified: 8-bit samples in 12-bit slots" }
}
```

A receiver can take a shorter or longer word than the transmitter sends. Extra low bits are ignored, and missing low bits read as zero if the transmitter pads with zeros.

### Right-justified

Right-justified data ends on the next LRCLK edge, so the LSB is the last bit of the slot. The following diagram shows 8-bit samples in 12-bit slots.

```wavedrom
{ "signal": [
    { "name": "BCLK",  "wave": "n........................." },
    { "name": "LRCLK", "wave": "01...........0...........1" },
    { "name": "SDATA", "wave": "=x...========x...========x", "data": ["R0","L7","L6","L5","L4","L3","L2","L1","L0","R7","R6","R5","R4","R3","R2","R1","R0"] }
  ],
  "head": { "text": "Right-justified: LSB at the end of the slot" }
}
```

The position of the MSB depends on the word length. A right-justified receiver must therefore be configured with the same word length as the transmitter.

## DSP mode A and mode B

DSP (digital signal processor) formats replace the left and right level of LRCLK with a short pulse. The pulse marks the start of the frame and is commonly one BCLK cycle wide. The right sample follows the left sample immediately, and any spare bits sit at the end of the frame.

In mode A, the left MSB appears one BCLK cycle after the rising edge of the frame sync. This is the same one-bit delay that I2S uses.

```wavedrom
{ "signal": [
    { "name": "BCLK",  "wave": "n................." },
    { "name": "FSYNC", "wave": "010..............1" },
    { "name": "SDATA", "wave": "==================", "data": ["R1","R0","L7","L6","L5","L4","L3","L2","L1","L0","R7","R6","R5","R4","R3","R2","R1","R0"] }
  ],
  "head": { "text": "DSP mode A: one BCLK delay" }
}
```

In mode B, the left MSB appears in the same cycle as the frame sync pulse. This matches left-justified timing, where the MSB has no delay.

```wavedrom
{ "signal": [
    { "name": "BCLK",  "wave": "n................." },
    { "name": "FSYNC", "wave": "010..............1" },
    { "name": "SDATA", "wave": "==================", "data": ["R0","L7","L6","L5","L4","L3","L2","L1","L0","R7","R6","R5","R4","R3","R2","R1","R0","L7"] }
  ],
  "head": { "text": "DSP mode B: no delay" }
}
```

Names vary between vendors. Some datasheets use the terms PCM (pulse code modulation) mode or short frame sync. Compare the datasheet timing diagram rather than the mode name, and check which BCLK edge samples the data.

## TDM: more than two channels

TDM (time division multiplexing) extends the DSP frame to carry more slots, typically 4, 8 or 16. Microphone arrays and multichannel codecs use it to share one SDATA wire. The following frame has four slots in mode A timing.

```wavedrom
{ "signal": [
    { "name": "BCLK",  "wave": "n................................." },
    { "name": "FSYNC", "wave": "010..............................1" },
    { "name": "SDATA", "wave": "x.=.......=.......=.......=.......", "data": ["Slot 0","Slot 1","Slot 2","Slot 3"] }
  ],
  "head": { "text": "TDM: four slots per frame" }
}
```

Configure each device with the slots it owns, often as a slot mask or an offset in BCLK cycles. A device that shares SDATA must release the line, known as tri-stating, outside its own slots.

The bit clock rises with the channel count. Eight 32-bit slots at 48 kHz need a BCLK of 12.288 MHz.

## When it sounds wrong

A format mismatch usually still produces sound, so the symptom points to the cause.

| Symptom | Likely cause |
|---------|--------------|
| Harsh, loud distortion on a recognisable signal | One-bit offset: I2S against left-justified, or mode A against mode B |
| Left and right swapped | LRCLK polarity inverted |
| Very quiet, possibly distorted | Right-justified data read as left-justified |
| Loud noise from a right-justified link | Receiver word length does not match the transmitter |
| Intermittent clicks or crackle | Data sampled on the wrong BCLK edge, or a signal integrity fault |
| Wrong pitch | Sample rate or clock divider set incorrectly |

A one-bit offset moves the sign bit. The receiver then reads some positive values as negative, or the reverse, which sounds far worse than a change in volume.

To test a new link:

1. Confirm the LRCLK frequency equals the sample rate.
2. Count the BCLK cycles in one frame.
3. Check the MSB position against the frame edge on a logic analyser.
4. Send a tone on the left channel only, at -20 dBFS.
5. Measure the output voltage and compare it with the datasheet full-scale figure minus 20 dB.
