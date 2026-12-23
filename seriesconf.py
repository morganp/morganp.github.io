"""Navigation and Deep Dive Series data, imported by pelicanconf.py.

Posts join a series with two metadata lines: `Series: <key>` and `Part: 04`.
"""

SITE_NAV = [
    ('Articles', '/', 'articles'),
    ('Deep Dive Series', '/deep-dives/', 'deep-dives'),
    ('Tools', '/tools/', 'tools'),
    ('About', '/pages/about.html', 'about'),
]

CATEGORY_ORDER = [
    'Engineering', 'Hardware & Homelab', 'Programming', 'Unix & Tools',
    'Home & Garden', 'Music', 'Outdoor', 'Photography', 'Woodwork',
]


def _svg(body):
    return ('<svg viewBox="0 0 320 110" aria-hidden="true" fill="none" stroke="currentColor" '
            'stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>')


ART = {
    'chip': _svg('<rect x="115" y="15" width="90" height="80" rx="8"/><rect x="128" y="28" width="28" height="24"/>'
                 '<rect x="164" y="28" width="28" height="24"/><rect x="128" y="60" width="64" height="22"/>'
                 + ''.join(f'<path d="M115 {y}H80M205 {y}h35"/>' for y in (30, 55, 80))),
    'bus': _svg(''.join(f'<path d="M60 {y}H260M{x} {y}l{d} -7M{x} {y}l{d} 7"/>' for y, x, d in
                        [(15, 260, -12), (35, 260, -12), (55, 60, 12), (75, 260, -12), (95, 60, 12)])),
    'wave': _svg('<path d="M20 40h30V15h40v25h40V15h40v25h40V15h40v25h50"/><path d="M20 95h60V70h90v25h60V70h70"/>'),
    'fft': _svg(''.join(f'<path d="M{30 + i * 20} 100V{100 - h}"/>' for i, h in
                        enumerate([8, 14, 22, 85, 30, 16, 12, 10, 48, 18, 10, 8, 64, 14]))),
    'blocks': _svg(''.join(f'<rect x="{110 + c * 20}" y="{5 + r * 20}" width="16" height="16" fill="currentColor" '
                           f'fill-opacity="{max(0, 1 - (r + c) / 6):.2f}" stroke-width="1.5"/>'
                           for r in range(5) for c in range(5))),
}

# Article series. `stages` are (label, first part, last part).
SERIES = {
    'soc': {
        'title': 'System on Chip', 'page': '/deep-dives/system-on-chip.html',
        'blurb': 'From transistors to software.', 'hue': 250, 'art': 'chip',
        'stages': [('Stage 1: the big picture', 1, 3), ('Stage 2: the building blocks', 4, 8),
                   ('Stage 3: designing one', 9, 99)],
        'next': 'soc-intermediate',
    },
    'soc-intermediate': {
        'title': 'System on Chip, intermediate', 'page': '/deep-dives/system-on-chip-intermediate.html',
        'blurb': 'For engineers building and debugging real designs.', 'hue': 275, 'art': 'chip',
        'stages': [('Stage 1: moving data', 1, 3), ('Stage 2: getting to silicon', 4, 6),
                   ('Stage 3: talking to software', 7, 99)],
    },
    'digital-design': {
        'title': 'Digital design', 'page': '/deep-dives/digital-design.html',
        'blurb': 'Transistors, gates and timing.', 'hue': 140, 'art': 'wave',
        'stages': [('From mask to metastability', 1, 99)],
    },
}

_X = '/amba-explorer/'

# Interactive series: stops are explorer pages rather than posts.
AMBA = {
    'title': 'AMBA bus protocols', 'page': '/deep-dives/amba.html',
    'blurb': 'Step through every handshake, signal by signal.', 'hue': 195, 'art': 'bus',
    'stages': [
        ('Peripheral bus to coherent fabric', [
            ('APB', 'Simple register access in two phases: setup, then access.', _X + 'APB-Explorer.dc.html'),
            ('AHB', 'Pipelined address and data phases with bursts.', _X + 'AHB-Network-Explorer.html'),
            ('AXI', 'Five independent channels, IDs and out-of-order completion.', _X + 'AXI-Explorer.dc.html'),
            ('ACE', 'Cache coherency on top of AXI, with snoop channels.', _X + 'ACE-Explorer.dc.html'),
            ('CHI', 'Packet-based coherency for larger systems.', _X + 'CHI-Network-Explorer.html'),
        ]),
        ('Alongside', [
            ('LPI', 'Handshakes for clock and power control.', _X + 'LPI-Explorer.dc.html'),
            ('ATB', 'Carrying trace data.', _X + 'ATB-Network-Explorer.html'),
            ('AXI-Stream', 'Point-to-point data streams without addresses.', _X + 'AXI-Stream-Network-Explorer.html'),
        ]),
    ],
}

PLANNED = [
    {'title': 'Signals: the FFT', 'blurb': 'From samples to spectrum.', 'hue': 60, 'art': 'fft'},
    {'title': 'Compression', 'blurb': 'JPEG first, then video codecs.', 'hue': 320, 'art': 'blocks'},
]
