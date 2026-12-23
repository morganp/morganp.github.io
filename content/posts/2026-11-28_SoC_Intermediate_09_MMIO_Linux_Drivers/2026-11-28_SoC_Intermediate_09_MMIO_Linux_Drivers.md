Title: SoC Intermediate 09: Memory-mapped I/O and Linux drivers
Series: soc-intermediate
Part: 09
Date: 2026-12-14
Category: Engineering
Tags: SoC, Hardware, Linux, Device Drivers, MMIO, Arm, AXI
Slug: soc-intermediate-09-mmio-linux-drivers
Author: morganp
Summary: Why a device register is not memory, how the compiler, the CPU and the interconnect each treat it as memory unless told otherwise, and how a Linux platform driver maps, orders and flushes its register accesses.
Status: published

[![A programmer at a desk sends one register write along a bus, through gates labelled compiler, CPU and interconnect, to a device register panel]({static}/images/SoC/ArticleI09/00-register-write-hero-900w.png)]({static}/images/SoC/ArticleI09/00-register-write-hero-HQ.png)

*Series: Intermediate SoC Design | Article 9 of 10*

---

## The poll loop that never exits

The UART (universal asynchronous receiver-transmitter) driver works in a debug build. It prints its boot banner, character by character. Rebuilt at `-O2`, it prints nothing and the core spins at full load.

A logic analyser on the bus shows one read of the status register, then silence. The loop in the source reads the register on every pass. The bus says it read it once.

This article explains how a CPU (central processing unit) talks to a device through MMIO (memory-mapped input/output), and why each layer between the C code and the device must be told the address is not memory. It ends with a minimal Linux platform driver. It targets RTL (register transfer level) engineers who hand register maps to software teams, and driver writers who receive them.

```c
#define UART_DR  ((uint32_t *)0x09000000)
#define UART_FR  ((uint32_t *)0x09000018)
#define FR_TXFF  (1u << 5)              /* transmit FIFO full */

void uart_putc(char c)
{
    while (*UART_FR & FR_TXFF)
        ;
    *UART_DR = c;
}
```

Clang at `-O2` for AArch64 compiles that loop to this:

```text
uart_putc:
    mov   w8, #24
    movk  w8, #2304, lsl #16
    ldrb  w8, [x8]
    tbnz  w8, #5, .LBB0_2
    ...
.LBB0_2:
    b     .LBB0_2
```

AArch64 is the 64-bit Arm instruction set:

- **Registers have two names.** `x8` names all 64 bits of register 8, and `w8` names its low 32 bits.
- **Every instruction is exactly 32 bits long.** The opcode and register fields use half of those bits, so a `mov` instruction can carry a constant of at most 16 bits. The listing prints constants in decimal.
- **Large constants take one instruction per non-zero 16-bit half.** `0x0900_0018` has two non-zero halves and takes two instructions. `0x0900_0000` has one and takes one.
- **Names starting `.L` are labels.** The compiler marks a position in the code, such as `.LBB0_2`, so a branch instruction can jump to it.

```text
mov   w8, #24
```

Sets the 32-bit register `w8` to 24 (integer), which is `0x18` (hexadecimal), and clears its upper 16 bits. `w8` now holds `0x0000_0018`, the low half of the `UART_FR` address.

```text
movk  w8, #2304, lsl #16
```

Moves 2304, which is `0x0900`, into bits 31 to 16 and keeps bits 15 to 0 unchanged. The `k` stands for keep. `w8` now holds the full address `0x0900_0018`, as defined by `UART_FR ((uint32_t *)0x09000018)` in the C example above.

```text
ldrb  w8, [x8]
```

Reads one byte from the address in `x8`, the register just built through its 32-bit name `w8`. This is the only read of the flag register the function makes.

```text
tbnz  w8, #5, .LBB0_2
```

Tests bit 5, the transmit FIFO (first in, first out) full flag, and jumps to `.LBB0_2` if it is set.

```text
...
```

Stands for the path that writes the character to `UART_DR` and returns, taken when bit 5 is clear.

```text
.LBB0_2:
    b     .LBB0_2
```

Branches to its own address, so the core spins there and never reads the flag again.

The compiler treats `*UART_FR` as ordinary memory. Nothing in the loop writes memory, so it reads the flag once and decides the loop runs zero times or forever. It also narrowed the 32-bit read to a single byte, which some peripherals reject with a bus error.

---

## An address that is not memory

Every load and store from the CPU leaves as a bus transaction with an address. The interconnect decodes the address and routes the transaction to one subordinate. Older documents call the roles master and slave; the AXI signal names are unchanged. A DRAM (dynamic random-access memory) controller owns one range. Each peripheral owns a small window, often 4 KB.

```dot
digraph AddressMap {
    rankdir=LR;
    node [shape=box, style=rounded, fontname="Helvetica", fontsize=11];
    edge [fontname="Helvetica", fontsize=9];

    CPU  [label="CPU\nload / store"];
    IC   [label="interconnect\naddress decoder", color="#7B35C2", fontcolor="#7B35C2"];
    DRAM [label="DRAM controller\n0x8000_0000 +"];
    UART [label="UART registers\n0x0900_0000", color="#E07820", fontcolor="#E07820"];
    TMR  [label="timer registers\n0x4001_0000", color="#E07820", fontcolor="#E07820"];

    CPU -> IC;
    IC -> DRAM;
    IC -> UART;
    IC -> TMR;
}
```

Memory stores a value and returns it unchanged. A register in a peripheral connects to a state machine, so an access can change the device:

- **Volatile status.** The hardware updates the value between reads, as the UART flag does.
- **Read side effects.** Reading a receive data register pops a byte from the FIFO. Some status registers clear on read.
- **Write side effects.** A write-1-to-clear (W1C) register clears only the bits written as 1. A doorbell register starts a transfer on any write.

Two reads of the same address can return two different values, and the second read can destroy data the first one left behind. Any layer that removes, repeats, merges or reorders an access changes the program.

---

## Three layers that assume memory

Three layers stand between the C statement and the device. Each one optimises for memory by default.

1. **The compiler** keeps a value in a register, deletes a repeated read, merges adjacent writes and narrows wide accesses. A `volatile` qualifier forbids all four: every access in the source becomes exactly one access of the declared width.
2. **The CPU** caches, speculates, merges and reorders loads and stores. The MMU (memory management unit) page tables carry a memory type for each page, and a Device memory type turns these optimisations off.
3. **The interconnect** may buffer a write and acknowledge it before the write reaches the device.

`volatile` fixes only the first layer. The compiler emits one store per source write, then the CPU and the interconnect decide when that store arrives. A pointer to a device register is a message channel to a state machine, and every layer treats it as memory unless the code and the page tables say otherwise.

### Device memory attributes

Armv8-A defines Normal memory and four Device memory types. Every Device type forbids caching and speculative reads. The letters name three more permissions, and `n` removes each one:

| Attribute | Gathering (G) | Reordering (R) | Early write acknowledgement (E) |
|---|---|---|---|
| Normal | allowed | allowed | allowed |
| Device-GRE | allowed | allowed | allowed |
| Device-nGRE | forbidden | allowed | allowed |
| Device-nGnRE | forbidden | forbidden | allowed |
| Device-nGnRnE | forbidden | forbidden | forbidden |

Gathering merges several accesses into one bus transaction. Reordering lets accesses to the same peripheral arrive out of program order. Linux on arm64 maps device registers as Device-nGnRE, so accesses to one device stay separate and in order.

The E permits a posted write. The CPU issues the write with the AXI bufferable bit set, `AWCACHE[0]` equal to 1, and a buffer in the interconnect may return the write response on the B channel at once. The store retires while the data is still travelling.

```wavedrom
{
  "signal": [
    {"name": "clk",               "wave": "P..........."},
    {"name": "AWVALID (CPU)",     "wave": "010........."},
    {"name": "BVALID (buffer)",   "wave": "0.10........"},
    {"name": "write at device",   "wave": "0.......10.."},
    {"name": "device IRQ",        "wave": "1........0.."}
  ],
  "head": {"text": "The buffer acknowledges the write six cycles before it reaches the device"}
}
```

For those six cycles, the CPU believes the device has changed state and the device has not.

---

## Writing a platform driver

A Linux platform driver serves devices that the bus cannot discover, which covers most SoC peripherals. The DT (device tree) describes each device, and the kernel matches it to a driver by its `compatible` string. The example targets an imaginary timer with four registers:

| Offset | Register | Fields |
|---|---|---|
| `0x00` | `CTRL` | bit 0 enable, bit 1 interrupt enable |
| `0x04` | `LOAD` | reload value, in clock cycles |
| `0x08` | `COUNT` | current count, read-only |
| `0x0C` | `STATUS` | bit 0 expired, W1C |

The DT node gives the register window, the interrupt and the clock:

```dts
timer@40010000 {
    compatible = "lizard,demo-timer";
    reg = <0x0 0x40010000 0x0 0x1000>;
    interrupts = <GIC_SPI 42 IRQ_TYPE_LEVEL_HIGH>;
    clocks = <&apb_clk>;
};
```

The driver maps the window, quietens the device, then claims the interrupt:

```c
// SPDX-License-Identifier: GPL-2.0
#include <linux/bits.h>
#include <linux/clk.h>
#include <linux/interrupt.h>
#include <linux/io.h>
#include <linux/mod_devicetable.h>
#include <linux/module.h>
#include <linux/platform_device.h>

#define DT_CTRL         0x00
#define DT_LOAD         0x04
#define DT_COUNT        0x08
#define DT_STATUS       0x0c

#define CTRL_EN         BIT(0)
#define CTRL_IRQ_EN     BIT(1)
#define STATUS_EXPIRED  BIT(0)

struct demo_timer {
    void __iomem *base;
    unsigned long expiries;
};

static irqreturn_t demo_timer_irq(int irq, void *data)
{
    struct demo_timer *t = data;

    if (!(readl(t->base + DT_STATUS) & STATUS_EXPIRED))
        return IRQ_NONE;                        /* another device on the line */

    writel(STATUS_EXPIRED, t->base + DT_STATUS); /* W1C */
    readl(t->base + DT_STATUS);                  /* flush the posted write */
    t->expiries++;
    return IRQ_HANDLED;
}

static void demo_timer_stop(void *data)
{
    struct demo_timer *t = data;

    writel(0, t->base + DT_CTRL);
}

static int demo_timer_probe(struct platform_device *pdev)
{
    struct device *dev = &pdev->dev;
    struct demo_timer *t;
    struct clk *clk;
    int irq, ret;

    t = devm_kzalloc(dev, sizeof(*t), GFP_KERNEL);
    if (!t)
        return -ENOMEM;

    t->base = devm_platform_ioremap_resource(pdev, 0);
    if (IS_ERR(t->base))
        return PTR_ERR(t->base);

    clk = devm_clk_get_enabled(dev, NULL);
    if (IS_ERR(clk))
        return PTR_ERR(clk);

    irq = platform_get_irq(pdev, 0);
    if (irq < 0)
        return irq;

    /* A bootloader may have left the timer running. */
    writel(0, t->base + DT_CTRL);
    writel(STATUS_EXPIRED, t->base + DT_STATUS);

    ret = devm_request_irq(dev, irq, demo_timer_irq, IRQF_SHARED,
                           dev_name(dev), t);
    if (ret)
        return ret;

    ret = devm_add_action_or_reset(dev, demo_timer_stop, t);
    if (ret)
        return ret;

    writel(clk_get_rate(clk) / 100, t->base + DT_LOAD);  /* 10 ms */
    writel(CTRL_EN | CTRL_IRQ_EN, t->base + DT_CTRL);
    return 0;
}

static const struct of_device_id demo_timer_of_match[] = {
    { .compatible = "lizard,demo-timer" },
    { }
};
MODULE_DEVICE_TABLE(of, demo_timer_of_match);

static struct platform_driver demo_timer_driver = {
    .probe  = demo_timer_probe,
    .driver = {
        .name           = "demo-timer",
        .of_match_table = demo_timer_of_match,
    },
};
module_platform_driver(demo_timer_driver);

MODULE_DESCRIPTION("Demo memory-mapped timer");
MODULE_LICENSE("GPL");
```

`devm_platform_ioremap_resource()` reads the `reg` property, reserves the range and maps it with Device-nGnRE attributes. The returned pointer carries the `__iomem` annotation, so the static checker `sparse` flags any plain dereference. The driver reaches the registers only through `readl()` and `writel()`, which perform one 32-bit volatile access each.

The `devm_` calls release their resources in reverse order on unbind. `demo_timer_stop()` registers last, so it runs first: the timer stops before the kernel frees the interrupt and unmaps the window.

---

## Ordering with DMA and interrupts

Device-nGnRE keeps accesses to one device in order. It says nothing about the order between a device access and an access to Normal memory. A DMA (direct memory access) engine from [article I-07]({filename}../2026-10-17_SoC_Intermediate_07_DMA_Controller/2026-10-17_SoC_Intermediate_07_DMA_Controller.md) depends on exactly that order.

### The doorbell write

A driver writes a descriptor into DRAM, then writes the descriptor address to a doorbell register. The descriptor write goes to Normal memory, and the doorbell write goes to Device memory. Without a barrier, the doorbell can overtake the descriptor, and the engine fetches stale bytes.

```mermaid
sequenceDiagram
    participant CPU
    participant DRAM
    participant Dev as DMA engine
    CPU->>DRAM: write descriptor
    Note over CPU: writel(): barrier, then store
    CPU->>Dev: write doorbell register
    Dev->>DRAM: fetch descriptor
    Dev-->>CPU: completion interrupt
    Note over CPU: readl(): load, then barrier
    CPU->>DRAM: read completed buffer
```

On arm64, `writel()` issues a `dmb oshst` barrier before the store, so earlier writes to memory become visible to devices first. `readl()` issues a barrier after the load, so later memory reads cannot run ahead of the status read.

`writel_relaxed()` and `readl_relaxed()` drop those barriers. Accesses to the same device still stay in order, because the Device-nGnRE type guarantees that. The relaxed forms suit a run of configuration writes that touch no DMA buffer. Use `writel()` for any access that publishes memory to the device or reports memory back to the CPU.

### Flushing a posted write

The handler in the timer driver clears `STATUS` with a W1C write. With early write acknowledgement, that write can still sit in an interconnect buffer when the handler returns. The CPU then writes the EOI (end of interrupt) to the GIC (generic interrupt controller), the level-sensitive line is still high, and the interrupt fires again. [Article I-08]({filename}../2026-11-04_SoC_Intermediate_08_Interrupt_Controllers/2026-11-04_SoC_Intermediate_08_Interrupt_Controllers.md) traced the same spurious interrupt from the controller side.

The read-back after the clear fixes it. The read goes to the same device, so it cannot overtake the write. Its data returns only after the device has seen the write. A barrier instruction cannot replace the read, because the barrier orders the CPU's accesses and the buffer sits beyond the CPU.

---

## A checklist for register access

1. Access registers through `readl()` and `writel()`, never through a plain pointer.
2. Keep the `__iomem` annotation and run `sparse` with `make C=1`.
3. Map each window with `devm_platform_ioremap_resource()`, which picks the Device memory type.
4. Use the access width the register map states. A 32-bit register gets a 32-bit access.
5. Use the non-relaxed accessors whenever a DMA buffer is involved.
6. Read back a W1C clear before returning from a handler.
7. Quieten the device before requesting its interrupt.
8. Return `IRQ_NONE` when the status register shows no event, so shared lines work.

For any register write that must take effect before the next step, find the read that proves the device has received it.

---

*Previous: [Article I-08: Interrupt controllers in depth]({filename}../2026-11-04_SoC_Intermediate_08_Interrupt_Controllers/2026-11-04_SoC_Intermediate_08_Interrupt_Controllers.md)*
*Next: Intermediate Article 10, SoC power management techniques*
