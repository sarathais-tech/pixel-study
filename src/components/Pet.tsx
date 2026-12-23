type PetProps = {
    stage: 'egg' | 'baby'
}

const colors: Record<string, string> = {
    o: '#805169',
    p: '#f59fbd',
    h: '#ffe5ef',
    d: '#d45b91',
    s: '#c3a2ed',
    y: '#f8d98a',
    k: '#402c3a',
    '.': 'transparent',
}

const sprites = {
    egg: [
        '............',
        '.....oo.....',
        '....oppo....',
        '...opphpo...',
        '...ophppo...',
        '..oppppppo..',
        '..oppspppo..',
        '..opsdsppo..',
        '..oppppppo..',
        '...oddddo...',
        '....oooo....',
        '............',
    ],
    baby: [
        '............',
        '...o...o....',
        '..oyo.oyo...',
        '..opppppo...',
        '.opkppkppo..',
        '.oppphpppo..',
        '..opppppo...',
        '...odddoo...',
        '..ooppdpooo.',
        '.opoppdpppo.',
        '..ooppoopoo.',
        '...oo..oo...',
    ],
}

export default function Pet({ stage }: PetProps) {
    return (
        <div
            className="pet-sprite"
            role="img"
            aria-label={stage === 'egg' ? 'Ovo mágico' : 'Dragão filhote'}
        >
            {sprites[stage].flatMap((row, y) =>
                [...row].map((pixel, x) => (
                    <span
                        key={`${x}-${y}`}
                        style={{ backgroundColor: colors[pixel] }}
                    />
                ))
            )}
        </div>
    )
}