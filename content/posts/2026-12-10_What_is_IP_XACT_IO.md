Title: What is IP-XACT IO
Date: 2026-12-10
Category: Engineering
Tags: IP-XACT, SoC, IEEE 1685, AXI, AMBA, Hardware, RTL
Slug: what-is-ip-xact-io
Author: morganp
Summary: How IP-XACT describes the inputs and outputs of a hardware block: ports, bus interfaces, abstraction definitions and port maps, and how tools use them to connect blocks.
Status: published

IP-XACT is an XML (Extensible Markup Language) format that describes a hardware block. Its IO (input and output) description covers the ports, the bus interfaces that group them and the port maps that link the two. Tools read this description to connect the block to other blocks without a person studying its port list. This post explains the IO description for RTL (register transfer level) designers and verification engineers who wire blocks together by hand, and shows what the XML adds. The version used throughout is IEEE (Institute of Electrical and Electronics Engineers) 1685-2022.

## A component and its ports

An IP-XACT description starts with a component. The component describes one IP (intellectual property) block, such as a DMA (direct memory access) engine. Its identity is a VLNV (vendor, library, name, version). Tools use this four-part key to find the block in a catalogue.

The component lists its ports under a model. Each port has a name, a direction and, for a vector, a left and right bound.

```xml
<ipxact:component xmlns:ipxact="http://www.accellera.org/XMLSchema/IPXACT/1685-2022">
    <ipxact:vendor>example.com</ipxact:vendor>
    <ipxact:library>peripherals</ipxact:library>
    <ipxact:name>dma_engine</ipxact:name>
    <ipxact:version>1.0</ipxact:version>
    <ipxact:model>
        <ipxact:ports>
            <ipxact:port>
                <ipxact:name>m_axi_awvalid</ipxact:name>
                <ipxact:wire>
                    <ipxact:direction>out</ipxact:direction>
                </ipxact:wire>
            </ipxact:port>
            <ipxact:port>
                <ipxact:name>m_axi_awaddr</ipxact:name>
                <ipxact:wire>
                    <ipxact:direction>out</ipxact:direction>
                    <ipxact:vectors>
                        <ipxact:vector>
                            <ipxact:left>31</ipxact:left>
                            <ipxact:right>0</ipxact:right>
                        </ipxact:vector>
                    </ipxact:vectors>
                </ipxact:wire>
            </ipxact:port>
        </ipxact:ports>
    </ipxact:model>
</ipxact:component>
```

This description carries the same information as a Verilog module header. A tool can read it, but it still cannot tell which ports belong together.

## Ports are not interfaces

A port list is flat. The names `m_axi_awvalid`, `m_axi_awaddr` and `m_axi_awready` sit beside `irq` and `clk`, and nothing in the list says that the first three are part of one AXI (Advanced eXtensible Interface) channel. A person infers the grouping from the prefix. A tool cannot rely on a naming habit, because vendors spell the prefix differently.

```dot
digraph ports {
    rankdir=LR
    node [fontname="monospace" fontsize=11 shape=box style=filled fillcolor="#F5F2EC" color="#2D2D2D"]
    edge [color="#4A4A4A"]

    subgraph cluster_flat {
        label="Flat port list"
        fontname="monospace"
        color="#4A4A4A"
        p1 [label="m_axi_awvalid"]
        p2 [label="m_axi_awaddr"]
        p3 [label="m_axi_awready"]
        p4 [label="irq"]
        p5 [label="clk"]
    }

    subgraph cluster_grouped {
        label="Bus interface"
        fontname="monospace"
        color="#7B35C2"
        bi [label="m_axi\nAXI4, initiator" fillcolor="#7B35C2" fontcolor="white"]
    }

    p1 -> bi
    p2 -> bi
    p3 -> bi
}
```

A bus interface adds the missing grouping. It names the protocol, states the role of the block in that protocol, and lists which physical ports carry which logical signals.

## Bus interfaces and abstraction definitions

Three separate elements describe a protocol and its use.

1. The bus definition names the protocol and its general rules, such as whether the bus is addressable.
2. The abstraction definition lists the logical ports of the protocol, with the direction, width and presence of each logical port for each role.
3. The bus interface sits on the component and states which bus and abstraction definition the block implements, and in which role.

Each protocol needs one bus definition and one abstraction definition, shared by every component that uses it. Tool vendors ship these files for common protocols such as AXI.

Documents name the roles differently. Current AMBA (Advanced Microcontroller Bus Architecture) documents use manager and subordinate. IEEE 1685-2022 uses initiator and target, and the 2014 edition and many older documents use master and slave. The XML element names in a file follow the edition that produced it.

## Port maps connect logical ports to physical ports

A bus interface contains a list of port maps. Each port map pairs a logical port from the abstraction definition with a physical port on the component.

```xml
<ipxact:busInterface>
    <ipxact:name>m_axi</ipxact:name>
    <ipxact:busType vendor="example.com" library="protocols" name="axi4" version="1.0"/>
    <ipxact:abstractionTypes>
        <ipxact:abstractionType>
            <ipxact:abstractionRef vendor="example.com" library="protocols" name="axi4_rtl" version="1.0"/>
            <ipxact:portMaps>
                <ipxact:portMap>
                    <ipxact:logicalPort>
                        <ipxact:name>AWVALID</ipxact:name>
                    </ipxact:logicalPort>
                    <ipxact:physicalPort>
                        <ipxact:name>m_axi_awvalid</ipxact:name>
                    </ipxact:physicalPort>
                </ipxact:portMap>
            </ipxact:portMaps>
        </ipxact:abstractionType>
    </ipxact:abstractionTypes>
    <ipxact:initiator/>
</ipxact:busInterface>
```

The `initiator` element states the role of the block on this interface. The XML does not describe wires. It describes meaning. The physical port `m_axi_awvalid` is the logical signal `AWVALID` in the initiator role of AXI4. A tool that holds the abstraction definition then knows the direction, the handshake partner `AWREADY` and the signals that must also be present.

## How tools use interface connections

A design file lists component instances and the connections between them. The connection joins one bus interface to another, not one port to another.

```dot
digraph design {
    rankdir=LR
    node [fontname="monospace" fontsize=11 shape=box style=filled fillcolor="#F5F2EC" color="#2D2D2D"]
    edge [fontname="monospace" fontsize=10 color="#E07820"]

    dma [label="dma_engine\nm_axi (initiator)"]
    mem [label="sram_ctrl\ns_axi (target)"]
    dma -> mem [label="interconnection"]
}
```

From that single connection a tool does three jobs. It checks that both interfaces use the same bus type and that the roles are opposite. It maps each logical port to the physical ports on both sides, so a differently named port still connects to the correct partner port. It then generates the top-level HDL (hardware description language) with every wire named and sized.

Tools report mismatches at assembly time. A connection between two initiators fails the check before simulation starts. So does a connection between an AXI4 interface and an AXI4-Lite interface. IP-XACT also describes register maps. The [article on hardware and software co-design in the SoC (System on Chip) series]({filename}/posts/2026-07-06_SoC_Article_11_HW_SW_Co_Design/2026-07-06_SoC_Article_11_HW_SW_Co_Design.md) shows where they fit in a design.

## Check a description before you rely on it

A hand-edited or generated description can disagree with the RTL it claims to describe. Three checks catch most faults.

1. Validate the file against the 1685-2022 schema.
2. Confirm that every VLNV reference resolves to a bus definition and abstraction definition in the catalogue.
3. Compare each physical port name, direction and width against the RTL module header.

Run these in CI (continuous integration) so a port rename in the RTL fails the build instead of producing a wrong top level.
