# AMBA network explorer spec review

Reviewed 2026-12-06 by one Fable subagent per page. Each page source was unpacked from its bundle and read against the Arm spec text. AHB and AXI were re-run after a first pass that used memory only. Nothing here is fixed unless marked.

House style applies to every fix: Manager and Subordinate with a first-use note, no em dashes, no cleft sentences.

## LPI

Checked against IHI 0068D and the PCK-600 TRM 101150_0005_01. PPU spec (DEN0051) not retrieved. **Status: main errors fixed in commit 5b0a1f1** (LPC any-controller rule, sequencer order, P2Q bitmaps, deny and clk_qactive rules, Q_CONTINUE, invented clock-channel names, LPD-Q device range, FUNC_RET). Still open: PPU claims, retention ladder contradiction at L4, device swap between traces.

Sources checked: IHI 0068D (text extracted), PCK-600 TRM 101150_0005_01. The PPU architecture spec (DEN0051) was NOT retrieved, so PPU register and mode claims are unverified. Line numbers refer to template.html.

**Confirmed errors**

1. L1286, L2803: `ctrl_qdeny_o` HIGH "when ctrl_qreqn_i and ctrl_qacceptn_o are in opposite states". That condition belongs to `clk_qactive_o` (TRM 3.1). It also contradicts IHI 0068D 2.1 (QDENY is LOW in Q_REQUEST and Q_EXIT). The real second deny cause is `dev_qactive_i` rising with ACTIVE_DENY=1.
2. L1288, L2805: `clk_qactive_o` list omits the ctrl req/accept mismatch and `ctrl_qdeny_o` HIGH. "From reset until initialization completes" is listed for LPD-P and P2Q, not LPD-Q.
3. L1810-1829, `askMap` L1061 area: sequencer entry runs dev0 to dev2, exit reversed. TRM 3.1.2 says entry starts at dev[NUM_QCHL-1] and descends; exit runs dev[0] upward. Exactly inverted.
4. L1328-1334, L5 intro (958), hazard message L1668, L1676: LPC asks the component only when every controller has requested. TRM 3.3 says the opposite: ANY controller requesting quiesces the device, and it exits when the LAST controller exits. The bypass "break it" scenario therefore teaches an inverted rule. Also named LPC-Q; 2 or 3 controllers, 1 to 32 devices, so "N:1, one component out" is wrong.
5. L1282: LPD-Q "1 to 8 devices". TRM Table 3-1: NUM_QCHL 2 to 32.
6. L1348-1351, 1395, 1950, 1974: a P2Q acts on ONE PSTATE. TRM 3.4.2: `CTRL_P_CH_PWR_PSTATE_MAP[15:0]` and `CTRL_P_CH_OP_PSTATE_MAP[15:0]` are per-mode bitmaps; `CTRL_P_CH_PACTIVE_MAP[31:0]` drives any chosen PACTIVE bits (L1354, L2811 also wrong).
7. L1390: FUNC_RET "logic state held, clock stops". The page's own table (L1011) and PPU definition: logic ON, RAM retained.
8. L1618-1619, 1492, 1518: `clkq_qreqn_o` / `clkq_qacceptn_i` are invented. The PCK-600 PPU has `devclken_o` plus `ppuclk_*`, where the PPU is the device of a clock controller. CLK-CTRL's upstream ports are `pwr_q*` / `hc_q*`. Contradicts L1 intro ("no protocol, just an enable").
9. State tables L1838-1840, 1889-1891, 2035-2037: Q_EXIT skipped, Q_CONTINUE never shown (dev1 at cycles 10-11 of the deny trace is Q_CONTINUE, labelled Q_DENIED).
10. L958: "two masters" (meaning controllers).

**Internal contradictions**

- L1226 (QACTIVE must be LOW before a request) versus deny trace L1873 (requests with `ctrl_qactive_o` HIGH). IHI 0068D 2.1 permits it; the PPU rule is unverified.
- L4 intro / L1234 (no direct retention to deeper mode) versus ladder trace L1947 (ON, FUNC_RET, MEM_RET, OFF directly).
- dev1/dev2 swap between bridge and GIC0 across traces; L1927 says "DMA branch" in a CPU/bridge/GIC trace; L2810 "Either DMA".
- L2809 note: LPD-P aggregates after the converter, not before.

**Doubtful / unverified**

- L1537 "must deny rather than accept": IHI 0068 lets a device delay acceptance instead.
- L1521 CLK-CTRL gates only on PPU request: the TRM describes autonomous gating on device quiescence.
- All DEN0051 items: mandatory modes, PPU_PWSR/STSR/PMER behaviour, PCSMPSTATE [15:8] RAM field (TRM confirms width only), operating-mode zeroing, AXI LPI not connectable to P-Channel, lock.
- No page text covers device reset values (QACCEPTn/QDENY LOW, PACCEPT/PDENY LOW) or P-Channel state names.

**Overall**: raw Q/P-Channel waveforms obey IHI 0068D transition rules, but the PCK-600 block behaviour (LPC-Q, sequencer order, P2Q mapping, deny rule) is wrong in four central places.

## ACE

Checked against IHI 0022E. **Status: items 1 to 9 fixed in the ACE repo (2026-12-06)**; doubtful items left as they were.

Verified against Arm IHI 0022E (ID033013) full text, fetched from documentation-service.arm.com. Line numbers refer to `/private/tmp/claude-501/s/856588824142/scratchpad/review/ace/template.html`. Nothing was edited.

**Confirmed errors**

1. **MakeInvalid modelled as MakeUnique** (L240, 243, 380, 482, 648). The page calls MakeInvalid an "upgrade" before a full-line overwrite, with the requester ending UD. That is MakeUnique, ARSNOOP 0b1100 (C4.7.1, Table C4-17). MakeInvalid (0b1101) is a cache maintenance invalidate, with requester start and end state I (C4.7.2, Table C4-19). Only the snoop is MakeInvalid (Table C5-1).
2. **ACE-Lite transaction set** (L321, also 282, 868). The page says ACE-Lite cannot issue MakeInvalid and can use only ReadOnce, WriteUnique and WriteLineUnique. Tables C11-1 and C11-2 also permit CleanShared, CleanInvalid, MakeInvalid, ReadNoSnoop, WriteNoSnoop and barriers.
3. **CleanUnique precondition rule is not a real rule** (L497, 870). The page rejects CleanUnique unless the requester is SC or SD. Table C4-14 permits start states I, UC and UD.
4. **CleanInvalid snoop response** (L423). A dirty line gets DataTransfer=1 with PassDirty=0 and ends I. Table C5-10 requires PassDirty=1 for UD to I and SD to I. This affects CleanUnique and WriteUnique flows, and `needMemWrite` at L590 depends on `!pd`.
5. **DVM Sync completion** (L384, 396, 526-535). The page has the R response to the Sync signal completion. Per C12.3.2, R for the Sync only follows the CR acknowledgements. Completion is a DVM Complete (ACSNOOP 0b1110) on the originator's AC channel, acknowledged on CR. Each DVM Complete on AR also gets its own R response, which the page omits.
6. **Clock and reset names** (L372). "CLK · RESETn" should be ACLK and ARESETn (A3.1).
7. **RACK scope** (L296, 301). The page says "every cacheable read". C3.3 requires RACK for all read transactions, including barrier and DVM.
8. **NON-SHAREABLE break-it** (L472, 542, 677). It drives ARSNOOP ReadShared, ReadUnique or CleanUnique with ARDOMAIN 0b00. Table C3-7 makes that combination illegal, since coherent types need 0b01 or 0b10. The message should name that rule.
9. **ACE-Lite waveform** (L796, 636). It shows RRESP[3:2] IsShared/PassDirty for an ACE-Lite requester. C11.1 says ACE-Lite has no additional read response bits.

**Doubtful or imprecise**

- RACK/WACK "holds the line, no other request answered" (L37, 337, 395). C6.2 only forbids snooping that same manager for that line before its RACK/WACK.
- "Point of coherency" (L23, 290) does not appear in IHI 0022E.
- "xACK" lane name (L238, 395) is not a spec signal.
- The TWO-WRITERS detail assumes both caches can write; the rule itself is real.
- The snoop filter "superset" rule (L335, 676) is implied by C4.2 and C10 but not stated in those words.
- "DVM goes to every caching manager" (L289, 338). The spec says "participating components". I did not verify whether that includes ACE-Lite interfaces with AC and CR.
- "Dirty means memory is stale" (L23). The spec defines Dirty as responsibility for updating memory; an SC line may also differ from memory (C1 state definitions).

**Not present on the page:** ARBAR/AWBAR, CleanShared, WriteClean, Evict as a transaction, ReadClean, ReadNotSharedDirty, MakeUnique, and the meaning of Inner versus Outer Shareable.

**Master/slave:** only the one-time note at L16. No other occurrences.

**Overall:** encodings, CRRESP and RRESP bits, MOESI mapping and the read snoop flows match the spec; the MakeInvalid/MakeUnique conflation, the ACE-Lite transaction set, the CleanUnique rule, CleanInvalid PassDirty and DVM completion need fixing.

## ATB

Checked against IHI 0032C, 0032A and the CoreSight TRM. **Status: confirmed errors 1 to 4 fixed (2026-12-06)**, plus the ID allocation, ATCLKEN, async bridge and ENS wording. Still open: register names and EnS reset value, IDFILTER polarity, ATWAKEUP direction, no handshake-rule break-it messages.

ATB explorer review (read-only, nothing changed). Checked against Arm IHI 0032C (Issue C, text extracted from Arm's PDF), IHI 0032A for the v1.0 ID rule, and the CoreSight SoC-400 TRM (100536_0302_09) for funnel, replicator and bridges. File: /private/tmp/claude-501/s/856588824142/scratchpad/review/atb/template.html

**Confirmed errors**

1. Trigger beat, lines 737, 874, 1085 (and the 0x7D path in `step()`): the page says a 0x7D beat "signals a trace trigger rather than carrying trace" and sends it with the user's ATBYTES (default 4) and ATDATA 0x44332211, treating the payload as meaningless. Spec 4.3: each ATDATA byte is one trigger and holds the ATID of the source that triggered (0x00 = unknown source, not recommended); ATBYTES+1 is the number of triggers; one byte is recommended. The default beat would signal four triggers from IDs 0x11 to 0x44.
2. Flush end, line 849 ("Flush complete, and X's FIFO is empty") and line 848 ("everything it had is now downstream"): spec 4.2 says AFREADY "does not indicate that the FIFO is empty". It covers only trace generated up to the cycle AFVALID was asserted. The line 734 note is correct, so the two disagree.
3. Funnel tie-break, line 722 and model line 803 ("sends a tie to the rival first"): SoC-400 TRM 4.4.3 and 7.2.4 give equal priorities round robin, then the lowest port number. ETM_0 on port 0 wins a tie from idle. The page hedges with "check the TRM".
4. Synchronous bridge, lines 730 and 1092 ("for equal clocks and simply registers the signals"): TRM 3.3.6 and 7.6 cover synchronous domains on one clock with clock enables (1:1, 1:n, n:1, n:m) and an optional FIFO up to 256 deep.

**Doubtful or unverified**

- Lines 722, 798: a disabled funnel port "never receives ATREADY". The TRM says only that it is excluded from priority selection. ATB 3.2.2 requires ATREADY HIGH from a Receiver that cannot respond (powered down or absent). Not verified either way.
- Register names CTRLREG, PRIORITYCTRLREG, ENS, PRIPORT: the Arm TRM uses Ctrl_Reg, Priority_Ctrl_Reg, EnS0, PriPort0. The page's forms match vendor headers (Nordic). The TRM resets EnS to 0; the page defaults to 1.
- IDFILTER bit polarity (1 = discard) was not extracted from the TRM.
- Line 742: ID uniqueness as "an integration job rather than a protocol feature". Spec 4.1 defines fixed and programmed IDs and requires programmed IDs for reusable components. It also lets a source use more than one ID.
- Line 1069: ATCLKEN "optional" sits in a row tagged ATBv1.0; it is optional only from Issue B.
- Lines 729, 730: the async bridge as pure synchroniser latency. TRM 7.5 says it passes trace through a buffer.
- Line 1077, ATWAKEUP: wording matches chapter 6. The spec contradicts itself on direction (Table 2-5 lists it as a Transmitter input, Table 6-1 as Transmitter-sourced); the page gives none.

**Rule messages**

No "break it" label exists in the file. The four failure messages (lines 788 to 791, 798, 814) each map to a real rule: spec 4.1 ID ranges, the 0032A reservation of 0x70 to 0x7F at v1.0, funnel EnS, replicator filtering. No message covers the section 5.1 handshake rules (withdrawing ATVALID, changing the payload while stalled, dropping AFVALID before AFREADY).

**Terminology**

No master/slave anywhere. The page uses Transmitter/Receiver, as Issue C does, with no note that older issues and the SoC-400 TRM say master/slave. No invented signals.

**Overall**

Signal names, ID ranges, the handshake, ATBYTES sizing, flush timing and SYNCREQ match the spec. The trigger beat payload is the one substantive protocol error.

## APB

Checked against IHI 0024E. **Status: confirmed errors fixed (2026-12-06)** except the unverified CMSDK, NIC-400 and SP805 claims.

Checked against Arm IHI 0024E (PDF fetched from documentation-service.arm.com and text-extracted). Line numbers refer to `/private/tmp/claude-501/s/856588824142/scratchpad/review/apb/template.html`. Nothing was edited.

**Confirmed errors**

1. **L3 gives PSLVERR to an APB2 network (lines 685-687, 787, 852, 1135).** L3 is tagged `rev: 'APB2'`, yet the default completer "returns PSLVERR". PSLVERR and PREADY are APB3 additions (spec Table B-1). The waveform hides the PSLVERR row at APB2, so trace text and waveform disagree.
2. **"Hang" claims at APB2 (lines 686, 788).** "Instead of hanging" and "waits for a response that never comes" cannot happen without PREADY: an APB2 transfer always ends after two cycles. The model itself completes the transfer ("Transfer complete").
3. **Data width (line 1127).** "The 32-bit data buses". Spec 2.1.2: PWDATA/PRDATA can be 8, 16 or 32 bits. `PSTRB[3:0]` (line 1131) is likewise only the 32-bit case.
4. **PSLVERR "ignored by many completers" (line 1129).** Spec 3.4: Completers are "not required to support PSLVERR"; the Requester input is tied LOW.
5. **L1 out-of-range message contradicts itself (lines 771, 808).** It says PSEL is hardwired and the completer "would answer anyway", but the trace prints "No PSEL asserted" and PSEL=0.
6. **L8 blocked access (line 824).** The waveform shows PSLVERR=1 with PSEL=0. Spec 3.4: PSLVERR is valid only when PSEL, PENABLE and PREADY are all HIGH.
7. **APB5 coverage (line 1132).** Only PWAKEUP is listed. PAUSER, PWUSER, PRUSER, PBUSER, PNSE (RME) and the parity signals are missing. No invented signal names found.
8. **Terminology.** Requester/Completer matches the spec (section 1.1), but master/slave remains: "slave multiplexer" (682), "APB slave mux" (683, 717), `DEFAULT_SLV` (719), "bus master" (714), "APB master interface block" (1145; AMIB is "AMBA Master Interface Block"). There is no one-time note on the older terms, and the page does not follow house Manager/Subordinate.

**Omissions**

- PSTRB "must not be active during a read transfer" (Table 2-1) is not stated.
- Line 714 lists the requester's outputs without PENABLE.
- Spec note in 3.5: interpretations of PPROT[0] and PPROT[2] may differ, and PPROT[2] is only a hint.

**Doubtful or unverified**

- "Default completer | CMSDK" (line 1146): the APB spec has no default completer concept. I could not find the `cmsdk_apb_slave_mux` source to confirm its unselected-port behaviour; from memory, CMSDK only ships an AHB default slave.
- "Adds, at most, a cycle of combinational delay" (line 698) is self-contradictory wording.
- "Always a bridge from AHB or AXI" (line 714): the spec says only that transfers are initiated by an APB bridge.
- PENABLE rationale, "settle a full cycle" (line 1126), is not in the spec.
- NIC-400 "16 subports, each APB2/3/4" and the SSE-200 PPC always answering PSLVERR were not verified. From memory, the PPC response is configurable between bus error and RAZ/WI.
- Peripheral models, from memory only: real SP805 ignores locked writes silently (no PSLVERR) and resets unlocked. The "PL011-style" and "PL061-style" blocks use CMSDK UART/GPIO register names.

**"Break it" rules**

The page has no "break it" rule messages. Its only error messages are the decode ones above.

**Overall**

Phase sequencing, wait-state cycle counts, PPROT bit polarity and the revision tags of the signal table match IHI 0024E. The defects are the APB2/APB3 mix-up at L3, the fixed-32-bit claims, the thin APB5 coverage and the residual master/slave wording.

## AXI-Stream

Checked against IHI 0051B. **Status: both confirmed errors fixed (2026-12-06)**, plus TWAKEUP, reset and transfer-wording notes. Still open: no break-it messages, planned L5 width-converter rules.

Checked against Arm IHI 0051B (issue B, 2021), the PDF from documentation-service.arm.com extracted locally. Line numbers refer to /private/tmp/claude-501/s/856588824142/scratchpad/review/axi-stream/template.html.

**Confirmed errors**

1. **Grant held until TLAST is stated as a general rule (lines 367, 498).** The roadmap says "a grant lasts until TLAST" and the arbiter reference says "the grant lasts until TLAST". Spec section 2.7: "Interleaving of transfers in different steams is permitted on a per transfer basis and is not limited to TLAST boundaries." Section 2.6 note: "It is not required that arbitration only occurs on a TLAST boundary"; TLAST is only "an efficient point" for an arbitration change. Lines 108, 126 and 467 scope it correctly to this switch ("Here", "This switch"). The repo CLAUDE.md line "A switch holds a grant until TLAST" has the same problem.

2. **"One block per cycle" contradicts the page's own model (lines 106, 324, 357, 744).** This is internal, not a spec rule. The slice passes TREADY combinationally (line 543), so the slice's TREADY is the Transmitter's TREADY and falls in the same cycle as the FIFO's. Traced by hand with STALL 6: Receiver TREADY drops at model cycle 1, FIFO and Transmitter TREADY both drop at cycle 5. The gap is the FIFO fill time, not one cycle per block.

**Doubtful or incomplete**

- **"beat" (lines 24, 97 and throughout):** the word does not appear in IHI 0051B. The spec term is "transfer". The page defines beat as one transfer but never says it is not the spec's word.
- **TWAKEUP is absent from the page.** It is AXI5-Stream only (section 2.3), so the omission is defensible for an AXI4-Stream page, but there is no note saying so.
- **TID "carried through unchanged" / "does not rewrite" (lines 413, 470):** fine for this switch. The spec lets an interconnect generate or manipulate TID and TDEST as long as streams stay unique (2.7).
- **Reset rule missing (line 489):** "During reset, TVALID must be driven LOW" is not stated.
- **Planned L5 width-converter text (lines 377, 499)** omits the rules that only transfers with matching TID and TDEST may be merged, never across TLAST, and that TUSER stays with its byte (2.4.3). Nothing stated is wrong.
- **"Break it" rule messages:** this file has none, so there was nothing to check.
- **Register slice, skid buffer and registered FIFO full flag** are implementation behaviour that the spec does not cover. They are self-consistent with the simulation code apart from item 2.

**Verified against the spec text:** handshake rules including payload stability (2.2, 2.2.1), all four TKEEP/TSTRB combinations with 0/1 "Reserved, must not be used", the TKEEP default, null-byte removal, ARESETn active-LOW, the signal names, and issue B introducing Transmitter/Receiver (change history).

**Overall:** signal, handshake and byte-type content matches IHI 0051B. The two real problems are the grant-until-TLAST claim stated as protocol behaviour and the "one block per cycle" backpressure claim that the model itself does not exhibit.

Extracted spec text: /private/tmp/claude-501/s/856588824142/scratchpad/axis-spec.txt

## CHI

Checked against the CMN-700 TRM. The CHI spec (IHI 0050) was not retrieved, so this review is medium confidence. **Status: confirmed errors fixed (2026-12-06)**: snoop flits have no TgtID, RN-D snoops, TXREQLCRDV, DAT flit counts, XP ports, DN, default target note, SnpRespData direction, em dashes. Still open: snoop filter dirtiness simplification, missing break-it cases.

Checked against CMN-700 TRM r3p2 (102308_0302_07, text extracted locally) and CHI from memory plus an Arm community answer; the IHI 0050 PDF itself was not retrieved, so CHI section numbers are not given. Nothing was edited.

**Confirmed errors** (line numbers in `/private/tmp/claude-501/s/856588824142/scratchpad/review/chi/template.html`)
- **L24, 378, 502, 609, 975 ("SrcID, TgtID on every flit"; snoop routed "by TgtID")**: the CHI SNP flit has no TgtID field. L608 already lists SNP fields without it, so the page contradicts itself.
- **L94, 622, 623 ("RN-F is the only node that can be snooped"; RN-I/RN-D "never snooped")**: RN-D has an SNP channel and accepts DVM snoops (TRM glossary: RN-D "supports acceptance of DVM messages on the Snoop channel").
- **L1193, 1210 (`RXREQLCRDV · RN-F`)**: an RN-F has no RXREQ channel; its REQ credit input is `TXREQLCRDV`.
- **L607 ("a line is two to four flits")**: it is one, two or four flits (512/256/128-bit). L100 and L612 have it right.
- **L627 (XP "up to two device ports")**: CMN-700 allows up to four per MXP (TRM 3.1.1.1, 3.1.4.5). Two is the default and the CMN-600 figure.
- **L99, 575, 630 and L2 flow (default target as an internal responder returning NDERR)**: the CMN-700 RN SAM default target is the HN-D (TRM 3.4.6). The TRM also says the HN-F does not generate NDERR on decode error: reads return poison, the write response is dropped (TRM 5.2.5 and HN SAM text).
- **L631 (MN tagged "CMN-700", "plus configuration and debug")**: MN is a CHI node type that only handles DVM. In CMN-700 the DVM Node (DN) inside HN-D does this; configuration and debug are separate HN-D functions.
- **L438 (`RXDAT` "in · snoop data")**: snoop data leaves an RN on TXDAT. L436 omits SnpRespData from TXDAT.

**Doubtful or unverified**
- L486-489 and L3: the snoop filter is shown knowing RN-F1 is UD and skipping the memory read. A real filter tracks presence, not dirtiness (UC to UD is silent). Acceptable as a simplification only if labelled.
- L972: "reads memory in parallel with the snoop" also appears when no snoop is sent.
- L101: protocol credits attributed to "a home node"; any completer (HN or SN) grants them.
- L2 write: HN-F waits for the SN-F's CompDBIDResp before answering the RN. Legal, but not how CMN behaves.
- L30, 98, 529: RN SAM "at the requester's crosspoint". The TRM only says "internal to the interconnect".
- L596: subordinates differing in "width, speed or clock domain" is unsourced.
- Traces use `ADDR`; the field is `Addr`.

**Not on the page, so not reviewable**
- SN-I, CleanUnique, WriteUniquePtl, RetryAck and PCrdGrant flows, SD transitions. WriteBackFull and Evict appear only in the roadmap.
- Home-node hashing is one sentence (L561). XY routing and hashing are consistent with the TRM.
- Break-it: only credit withhold and unmapped address exist. Hotspot, lost DBID and wrong home node are missing, and neither existing message cites a spec rule or section.

**Terminology**: no master/slave misuse (one permitted note, L96), no invented opcodes. Em dashes throughout the prose break the repo rule.

**Overall**: the flows, opcodes, cache-state outcomes and credit model are sound. The errors cluster in SNP/TgtID, RN-D snooping, one signal name, and CMN-700 specifics (default target, XP ports, MN).

## AHB

 **Status: confirmed errors fixed (2026-12-06)** except HRESP blank outside a data phase, mux HREADY naming and the unverifiable hang and withdraw claims.

Spec: Arm IHI 0033C (2021, AHB-Lite and AHB5), fetched. Line numbers refer to the unpacked template.

**Confirmed errors**

- L774, L623, L1012: HSEL0 is driven low during the BUSY cycle. Table 2-4 requires HSELx asserted for any non-IDLE transfer, and BUSY is non-IDLE. Contradicts the page's own L1171.
- L654, L322, L443: "The manager may not change them until HREADY goes high" is shown in the first ERROR cycle too. Section 3.7.2 lets the Manager change the address while HREADY is LOW after an ERROR response. Section 3.7.1 also allows IDLE to NONSEQ and BUSY to SEQ during waits.
- L1044: SRAMx shows HSELk=1 sampling HADDR while HREADY is low. Section 4.2: a Subordinate samples HSELx, address and control only when HREADY is HIGH. L484 and L99 omit this.
- L1090, L461: "exactly one HSEL is ever high" is false for IDLE (HSELx may be asserted or deasserted).
- L434, L674: HRDATA on ERROR is "undefined and must be ignored". Section 5.1.3 says a Manager might still use it and recommends driving HRDATA to zero.

**Doubtful**

- L463: "Regions may not overlap" is not in the spec. The spec requires 1KB minimum regions aligned to 1KB, which the page omits.
- L483: "as many wait states as it needs". Section 5.1.2 requires a predetermined maximum.
- L504 ("hang the manager forever"), L38 and L900 ("cannot withdraw a transfer"), L674 ("write data was discarded"): not stated in the spec.
- L500: default subordinate inside the interconnect is an implementation choice.
- L782: HRESP blank outside a data phase would really be OKAY.
- L34: the mux passes HREADYOUT, not HREADY.
- L514: the 1KB rule applies to incrementing bursts (INCR4, INCR8, INCR16 too), not only INCR.

**Verified OK**

Signal names and directions, HTRANS and HBURST encodings, address and data pipelining, ERROR timing (two cycles), WRAP4 sequence, default subordinate behaviour, mux select retiming. No invented signals. No "break it" messages. Manager and Subordinate wording throughout, with the older-terms note at L105.

## AXI

 **Status: confirmed errors fixed (2026-12-06)**; omissions (4KB boundary, exclusives, VALID independence) and NIC-400 claims still open.

Spec: Arm IHI 0022 Issue H.c (cross-checked against Issue L), fetched. Line numbers refer to the unpacked template.

**Confirmed errors**

- L356 (also L733, L1613): "AxLEN beats" should be AxLEN + 1 beats (A3.4.1).
- L122, L1619, comment L1568: "forwards AxID onward unchanged" contradicts A5.2.3 and the page's own L619, L1387 and L1469. The manager's ID bits pass through, the ASIB appends its port number, and the subordinate sees the wider ID.
- L560: "Nothing orders a transfer to AMIB0 against a transfer to AMIB1" is false for same-ID traffic (A5.2.1).
- L99: master and slave wording is an edition change (Issue H.b, January 2021), not an AXI4 feature. Fixed in the repo: now names H.b.

**Doubtful**

- L786, L816: "its ID may be reused" implies an ID is locked while outstanding.
- L1633: reorder depth belongs to a Subordinate, not an AMIB.
- L469, L1003: "RDATA undefined, must be ignored". Issue L says only that the data is not required to be valid.
- L100, L355, L383: a grant covering a whole transfer is a model simplification.
- L502: DMA-330 as an AXI4 manager is unverified (AXI3 from memory).
- L376, L386: grant, decode match and region base/size are listed under SIGNALS but are not AXI signals.
- L532, L541, L596: NIC-400 behaviour claims unverified.
- Omissions: 4KB boundary, WRAP lengths, FIXED/WRAP 16-beat limit, INCR limit of 256, AxLOCK and exclusive access, VALID must not wait for READY.

**Verified OK**

Five channels and handshake, AxLEN/AxSIZE/AxBURST encodings, no WID in AXI4, ID reordering rules, response encodings, DECERR from the default subordinate, WSTRB, RLAST/WLAST, AxQOS, ACLK/ARESETn.

## Break-it controls (added 2026-12-06)

Each control arms a protocol violation and the narration then names the rule it breaks. Tested in Chrome, no console errors beyond the usual storage warnings.

| Page | Level | Control | Rule named |
|------|-------|---------|------------|
| ATB | L2 and later, with a stall | drops ATVALID in a stall | ATVALID stays high until ATREADY |
| ATB | same | changes ATDATA in a stall | payload holds until the beat transfers |
| ATB | flush levels | drops AFVALID early | AFVALID stays high until AFREADY |
| AHB | L2 | overlap regions | at most one HSEL per address |
| AHB | L3, with a wait on A | change HADDR in wait | a stalled address phase must not change |
| AXI-Stream | L3 | FIFO ignores full | TREADY low when the FIFO cannot accept |
| AXI-Stream | L4, both aimed at one output | arbiter interleaves packets | grant held to TLAST (a design rule, since TID interleave is legal) |
| CHI | L1 write | drop DBID | write data carries the DBID as TxnID |
| CHI | L2 | wrong home node | one home node per address |

Not built yet: CHI home node hotspot and credit exhaustion beyond the existing one-cycle withhold, AXI-Stream TLAST lost in a converter and TREADY loop (L5 is planned), AHB locked transfer starvation and missing default subordinate. ACE, LPI, APB and AXI were not touched in this pass.
