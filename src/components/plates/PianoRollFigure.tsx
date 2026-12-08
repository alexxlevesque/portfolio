import { random } from './geometry';
import YellowGlow from './YellowGlow';

// A beat as a piano roll: a keyboard down the left, four bars of A-minor chords (i–VI–III–VII) held in the low
// register, a sixteenth-note melody above them, and a velocity lane underneath. Seeded, so every build is the same.
const W = 400;
const H = 300;
const KEYS = 34; // keyboard width
const LEFT = KEYS + 4;
const RIGHT = W - 8;
const TOP = 12;
const ROLL_BOTTOM = 232;
const VEL_TOP = 244;
const VEL_BOTTOM = H - 12;

const LOW = 50; // D3
const HIGH = 76; // E5
const ROWS = HIGH - LOW + 1;
const ROW = (ROLL_BOTTOM - TOP) / ROWS;
const BARS = 4;
const STEPS = BARS * 16;
const STEP = (RIGHT - LEFT) / STEPS;

const isBlack = (pitch: number) => [1, 3, 6, 8, 10].includes(pitch % 12);
const rowY = (pitch: number) => TOP + (HIGH - pitch) * ROW;

type Note = { pitch: number; start: number; length: number; velocity: number; chord: boolean };
const rand = random(41);
const notes: Note[] = [];

// Chords: Am, F, C, G, one bar each, released a sixteenth early.
const CHORDS = [[57, 60, 64], [53, 57, 60], [52, 55, 60], [50, 55, 59]];
CHORDS.forEach((chord, bar) => {
    for (const pitch of chord) notes.push({ pitch, start: bar * 16, length: 15, velocity: 0.55 + 0.1 * rand(), chord: true });
});

// Melody: a random walk on the A-minor scale above the chords, on a sixteenth grid.
const SCALE = [65, 67, 69, 71, 72, 74, 76];
const RHYTHM = [0, 3, 6, 8, 10, 12, 14];
let degree = 3;
for (let bar = 0; bar < BARS; bar++) {
    const hits = RHYTHM.filter((_, k) => k === 0 || rand() > 0.3);
    hits.forEach((step, k) => {
        degree = Math.min(SCALE.length - 1, Math.max(0, degree + Math.round((rand() - 0.5) * 3)));
        const next = k + 1 < hits.length ? hits[k + 1] : 16;
        notes.push({
            pitch: SCALE[degree],
            start: bar * 16 + step,
            length: Math.max(1, next - step - (rand() > 0.5 ? 1 : 0)),
            velocity: 0.6 + 0.4 * rand(),
            chord: false,
        });
    });
}

// The glow sits on the highest melody note in the middle two bars, where the phrase peaks.
const middle = notes.filter((n) => !n.chord && n.start >= 16 && n.start < 48);
const peak = middle.reduce((best, n) => (n.pitch > best.pitch ? n : best), middle[0]);
const x = (step: number) => LEFT + step * STEP;
const rows = Array.from({ length: ROWS }, (_, k) => HIGH - k);

export default function PianoRollFigure() {
    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Illustration: a piano roll with four bars of chords, a melody above them and a velocity lane below."
            className="h-full w-full"
        >
            {/* Black-key rows are shaded, as on the keyboard. */}
            <g className="fill-ink" opacity={0.07}>
                {rows.filter(isBlack).map((p) => (
                    <rect key={p} x={LEFT} y={rowY(p)} width={RIGHT - LEFT} height={ROW} />
                ))}
            </g>

            {/* Grid: sixteenths faint, beats stronger, bars strongest. */}
            <g className="stroke-ink">
                {Array.from({ length: STEPS + 1 }, (_, s) => (
                    <line
                        key={s}
                        x1={x(s)}
                        x2={x(s)}
                        y1={TOP}
                        y2={ROLL_BOTTOM}
                        strokeWidth={s % 16 === 0 ? 0.8 : s % 4 === 0 ? 0.45 : 0.2}
                        opacity={s % 16 === 0 ? 0.8 : s % 4 === 0 ? 0.5 : 0.3}
                    />
                ))}
                {rows.map((p) => (
                    <line key={p} x1={LEFT} x2={RIGHT} y1={rowY(p)} y2={rowY(p)} strokeWidth={p % 12 === 0 ? 0.5 : 0.15} opacity={0.5} />
                ))}
            </g>

            <YellowGlow id="roll-peak" cx={x(peak.start + peak.length / 2)} cy={rowY(peak.pitch)} r={70} seed={9} />

            {/* Notes: a purple plate printed slightly off-register under each block. */}
            <g className="fill-ink-purple mix-blend-multiply" opacity={0.55}>
                {notes.map((n, k) => (
                    <rect key={k} x={x(n.start) + 1.4} y={rowY(n.pitch) + 1.4} width={n.length * STEP - 1} height={ROW - 1} rx={1} />
                ))}
            </g>
            <g className="stroke-ink" strokeWidth={0.7}>
                {notes.map((n, k) => (
                    <rect
                        key={k}
                        x={x(n.start)}
                        y={rowY(n.pitch)}
                        width={n.length * STEP - 1}
                        height={ROW - 1}
                        rx={1}
                        className={n.chord ? 'fill-ink-rose mix-blend-multiply' : 'fill-paper'}
                        fillOpacity={n.chord ? 0.7 : 1}
                    />
                ))}
            </g>

            {/* Keyboard */}
            <g className="stroke-ink" strokeWidth={0.6}>
                <rect x={0} y={TOP} width={KEYS} height={ROLL_BOTTOM - TOP} className="fill-paper" />
                {rows.filter((p) => p % 12 === 0 || p % 12 === 5).map((p) => (
                    <line key={p} x1={0} x2={KEYS} y1={rowY(p) + ROW} y2={rowY(p) + ROW} />
                ))}
                {rows.filter(isBlack).map((p) => (
                    <rect key={p} x={0} y={rowY(p)} width={KEYS * 0.6} height={ROW} className="fill-ink" />
                ))}
            </g>

            {/* Velocity lane */}
            <line x1={LEFT} x2={RIGHT} y1={VEL_BOTTOM} y2={VEL_BOTTOM} className="stroke-ink" strokeWidth={0.6} />
            <g className="stroke-ink-rose mix-blend-multiply" strokeWidth={1.1}>
                {notes.map((n, k) => {
                    const top = VEL_BOTTOM - n.velocity * (VEL_BOTTOM - VEL_TOP);
                    return <line key={k} x1={x(n.start) + 1} x2={x(n.start) + 1} y1={VEL_BOTTOM} y2={top} />;
                })}
            </g>
            <g className="fill-ink">
                {notes.map((n, k) => (
                    <circle key={k} cx={x(n.start) + 1} cy={VEL_BOTTOM - n.velocity * (VEL_BOTTOM - VEL_TOP)} r={1.3} />
                ))}
            </g>
        </svg>
    );
}
