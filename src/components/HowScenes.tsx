// Cartoon scenes for "How the ₹199 inspection works": one per step, same technician throughout.
// Drawn in the site palette: petrol uniform, mint cap, ivory rooms. No marigold (it's reserved).
// Everything important sits above y≈290 because the bill card overlaps the bottom of the scene.

const C = {
  petrol: '#073b31',
  petrol2: '#0c4a3e',
  mint: '#b6f5d7',
  mintSoft: '#e3f8ec',
  ivory: '#faf7f0',
  paper: '#fffdf8',
  ink: '#102e2b',
  muted: '#4b635e',
  green: '#1d8a5f',
  clay: '#b5452a',
  claySoft: '#fbe6dc',
  wall: '#f1ebdd',
  floor: '#e6dcc6',
  skin: '#c98b62',
  skinDark: '#a8694a',
  hair: '#231a15',
};

type Pt = [number, number];
type Arm = Pt[];

const ARM_DOWN_L: Arm = [[-28, -160], [-36, -122], [-38, -92]];
const ARM_DOWN_R: Arm = [[28, -160], [36, -122], [38, -92]];

function Limb({ pts, color, w = 15 }: { pts: Arm; color: string; w?: number }) {
  return (
    <polyline
      points={pts.map((p) => p.join(',')).join(' ')}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Hand({ at, r = 8.5 }: { at: Pt; r?: number }) {
  return <circle cx={at[0]} cy={at[1]} r={r} fill={C.skin} />;
}

function Face({ smile = true }: { smile?: boolean }) {
  return (
    <g>
      <circle cx={-8} cy={-194} r={2.6} fill={C.ink} />
      <circle cx={8} cy={-194} r={2.6} fill={C.ink} />
      <circle cx={-14} cy={-186} r={4} fill={C.skinDark} opacity={0.35} />
      <circle cx={14} cy={-186} r={4} fill={C.skinDark} opacity={0.35} />
      {smile ? (
        <path d="M-7 -183 q7 7 14 0" fill="none" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
      ) : (
        <path d="M-6 -182 h12" fill="none" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
      )}
    </g>
  );
}

/** The technician: petrol overalls, mint cap and badge. Feet at (0,0). */
function Tech({ x, y = 300, left = ARM_DOWN_L, right = ARM_DOWN_R, children }: {
  x: number;
  y?: number;
  left?: Arm;
  right?: Arm;
  children?: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={2} rx={42} ry={7} fill={C.ink} opacity={0.08} />
      {/* legs and shoes */}
      <rect x={-21} y={-96} width={17} height={92} rx={7} fill={C.petrol2} />
      <rect x={4} y={-96} width={17} height={92} rx={7} fill={C.petrol2} />
      <ellipse cx={-14} cy={-3} rx={14} ry={6} fill={C.ink} />
      <ellipse cx={14} cy={-3} rx={14} ry={6} fill={C.ink} />
      {/* arms behind the body */}
      <Limb pts={left} color={C.petrol} />
      <Limb pts={right} color={C.petrol} />
      <Hand at={left[left.length - 1]} />
      <Hand at={right[right.length - 1]} />
      {/* torso */}
      <rect x={-32} y={-172} width={64} height={84} rx={18} fill={C.petrol} />
      <rect x={-32} y={-104} width={64} height={10} fill={C.petrol2} />
      <rect x={8} y={-152} width={16} height={11} rx={3} fill={C.mint} />
      <path d="M-12 -172 L0 -158 L12 -172" fill="none" stroke={C.mint} strokeWidth={3} strokeLinejoin="round" />
      {/* head */}
      <rect x={-7} y={-182} width={14} height={12} fill={C.skin} />
      <circle cx={0} cy={-196} r={23} fill={C.skin} />
      <circle cx={-23} cy={-194} r={5} fill={C.skin} />
      <circle cx={23} cy={-194} r={5} fill={C.skin} />
      <Face />
      {/* cap */}
      <path d="M-24 -204 a24 22 0 0 1 48 0 z" fill={C.mint} />
      <path d="M-4 -205 h36 a5 5 0 0 1 0 8 h-36 z" fill={C.mint} />
      <circle cx={0} cy={-222} r={3} fill={C.petrol} />
      {children}
    </g>
  );
}

/** The customer: terracotta kurta, hair in a bun. Feet at (0,0). */
function Customer({ x, y = 300, left, right, smile = true, children }: {
  x: number;
  y?: number;
  left: Arm;
  right: Arm;
  smile?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={2} rx={40} ry={7} fill={C.ink} opacity={0.08} />
      <rect x={-17} y={-70} width={14} height={66} rx={6} fill={C.muted} />
      <rect x={3} y={-70} width={14} height={66} rx={6} fill={C.muted} />
      <ellipse cx={-11} cy={-3} rx={12} ry={5} fill={C.ink} />
      <ellipse cx={11} cy={-3} rx={12} ry={5} fill={C.ink} />
      <Limb pts={left} color={C.clay} w={14} />
      <Limb pts={right} color={C.clay} w={14} />
      <Hand at={left[left.length - 1]} r={8} />
      <Hand at={right[right.length - 1]} r={8} />
      <path d="M-28 -160 q0 -12 14 -12 h28 q14 0 14 12 l8 98 h-72 z" fill={C.clay} />
      <path d="M-8 -172 v26" stroke={C.claySoft} strokeWidth={3} strokeLinecap="round" />
      <rect x={-7} y={-182} width={14} height={12} fill={C.skin} />
      <circle cx={0} cy={-196} r={22} fill={C.skin} />
      <path d="M-23 -196 a23 23 0 0 1 46 -2 q-10 -14 -30 -10 q-10 2 -16 12 z" fill={C.hair} />
      <circle cx={18} cy={-216} r={10} fill={C.hair} />
      <Face smile={smile} />
      {children}
    </g>
  );
}

function WashingMachine({ x, y = 300, spin = false }: { x: number; y?: number; spin?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={60} cy={2} rx={66} ry={7} fill={C.ink} opacity={0.08} />
      <rect x={0} y={-150} width={120} height={150} rx={12} fill={C.paper} stroke={C.ink} strokeWidth={3} />
      <path d="M0 -122 h120" stroke={C.ink} strokeWidth={3} />
      <rect x={12} y={-141} width={34} height={10} rx={5} fill={C.mint} />
      <circle cx={92} cy={-136} r={6} fill="none" stroke={C.ink} strokeWidth={2.5} />
      <circle cx={108} cy={-136} r={3} fill={C.petrol} />
      <circle cx={60} cy={-62} r={40} fill={C.wall} stroke={C.ink} strokeWidth={3} />
      <circle cx={60} cy={-62} r={30} fill={C.mint} />
      <g className={spin ? 'scene-spin' : undefined}>
        <path d="M38 -60 q11 -12 22 0 t22 0" fill="none" stroke={C.petrol} strokeWidth={3} strokeLinecap="round" />
        <circle cx={52} cy={-74} r={4} fill={C.paper} />
        <circle cx={70} cy={-48} r={3} fill={C.paper} />
      </g>
      <path d="M42 -82 a26 26 0 0 1 20 -8" stroke={C.paper} strokeWidth={4} strokeLinecap="round" fill="none" />
    </g>
  );
}

function Room({ children, door = 'none', window: showWindow = false }: {
  children: React.ReactNode;
  door?: 'left' | 'right' | 'none';
  window?: boolean;
}) {
  return (
    <>
      <rect width={640} height={400} fill={C.wall} />
      <circle cx={520} cy={90} r={120} fill={C.mintSoft} />
      <circle cx={110} cy={60} r={70} fill={C.claySoft} opacity={0.8} />
      {/* window */}
      {showWindow && (
        <g transform="translate(470 54)">
          <rect width={110} height={88} rx={8} fill={C.paper} stroke={C.ink} strokeWidth={3} />
          <path d="M55 0 v88 M0 44 h110" stroke={C.ink} strokeWidth={3} />
          <path d="M14 30 q10 -12 22 0" fill="none" stroke={C.mint} strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
      {door !== 'none' && (
        <g transform={`translate(${door === 'left' ? 34 : 500} 96)`}>
          <rect width={104} height={208} rx={6} fill={C.petrol2} />
          <rect x={10} y={12} width={84} height={196} rx={4} fill={C.petrol} />
          <circle cx={door === 'left' ? 80 : 24} cy={118} r={6} fill={C.mint} />
        </g>
      )}
      <rect y={300} width={640} height={100} fill={C.floor} />
      <path d="M0 300 h640" stroke={C.ink} strokeOpacity={0.18} strokeWidth={3} />
      {children}
    </>
  );
}

function Tag({ x, y, text, w }: { x: number; y: number; text: string; w: number }) {
  return (
    <g transform={`translate(${x} ${y})`}><g className="scene-pop">
      <rect width={w} height={42} rx={21} fill={C.petrol} />
      <text x={w / 2} y={28} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.paper} fontFamily="inherit">
        {text}
      </text>
    </g></g>
  );
}

function Sparkle({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className="scene-twinkle" d="M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14 Z" fill={C.green} />
    </g>
  );
}

/* 1. The technician arrives and diagnoses the machine. */
function SceneVisit() {
  return (
    <Room door="left" window>
      <WashingMachine x={350} />
      <g transform="translate(176 300)">
        <rect x={-30} y={-40} width={60} height={40} rx={6} fill={C.muted} />
        <rect x={-30} y={-40} width={60} height={10} fill={C.ink} opacity={0.25} />
        <path d="M-12 -40 v-10 h24 v10" fill="none" stroke={C.mint} strokeWidth={5} strokeLinejoin="round" />
      </g>
      <Tech x={262} right={[[28, -160], [62, -170], [88, -186]]}>
        {/* magnifying glass held up to the machine */}
        <g className="scene-bob">
          <path d="M90 -184 L100 -196" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
          <circle cx={112} cy={-210} r={18} fill={C.mintSoft} fillOpacity={0.7} stroke={C.ink} strokeWidth={5} />
        </g>
      </Tech>
      <Tag x={498} y={156} w={118} text="₹199 visit" />
    </Room>
  );
}

/* 2. The estimate is shared before any work starts. */
function SceneEstimate() {
  return (
    <Room>
      <WashingMachine x={40} />
      <Tech x={250} right={[[28, -160], [58, -138], [86, -148]]} />
      {/* clipboard held out to the customer */}
      <g transform="translate(320 116)"><g className="scene-bob">
        <rect width={92} height={118} rx={10} fill={C.paper} stroke={C.ink} strokeWidth={3} />
        <rect x={30} y={-8} width={32} height={16} rx={5} fill={C.petrol} />
        <text x={46} y={30} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.petrol} fontFamily="inherit">
          ESTIMATE
        </text>
        <path d="M16 48 h60 M16 64 h44 M16 80 h52" stroke={C.ink} strokeOpacity={0.3} strokeWidth={5} strokeLinecap="round" />
        <path d="M16 100 h28" stroke={C.green} strokeWidth={6} strokeLinecap="round" />
        <circle cx={70} cy={100} r={9} fill={C.mint} />
        <path d="M65 100 l4 4 l7 -8" fill="none" stroke={C.petrol} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      </g></g>
      <Customer
        x={506}
        left={[[-26, -156], [-50, -132], [-72, -142]]}
        right={[[26, -156], [34, -120], [36, -92]]}
      >
        <g className="scene-pop">
          <circle cx={-46} cy={-246} r={20} fill={C.paper} stroke={C.ink} strokeWidth={2.5} />
          <circle cx={-28} cy={-222} r={5} fill={C.paper} stroke={C.ink} strokeWidth={2} />
          <text x={-46} y={-239} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.petrol} fontFamily="inherit">
            ?
          </text>
        </g>
      </Customer>
    </Room>
  );
}

/* 3. Going ahead: machine fixed, the ₹199 credited. */
function SceneGoAhead() {
  return (
    <Room>
      <WashingMachine x={84} spin />
      <Sparkle x={70} y={150} s={1.1} />
      <Sparkle x={220} y={134} s={0.8} />
      <Sparkle x={232} y={210} s={0.6} />
      <g transform="translate(144 100)"><g className="scene-pop">
        <circle r={28} fill={C.green} />
        <path d="M-12 1 l8 8 l16 -18" fill="none" stroke={C.paper} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </g></g>
      {/* thumbs up */}
      <Tech x={330} right={[[28, -160], [50, -186], [56, -222]]}>
        <rect x={51} y={-246} width={10} height={16} rx={5} fill={C.skin} />
      </Tech>
      <Customer
        x={470}
        left={[[-26, -156], [-40, -184], [-36, -214]]}
        right={[[26, -156], [34, -120], [36, -92]]}
      />
      <g transform="translate(196 30)"><g className="scene-pop">
        <rect width={104} height={64} rx={10} fill={C.paper} stroke={C.ink} strokeWidth={3} />
        <text x={52} y={28} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.green} fontFamily="inherit">
          −₹199
        </text>
        <text x={52} y={50} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted} fontFamily="inherit">
          credited
        </text>
      </g></g>
    </Room>
  );
}

/* 4. Not repairing: pay the ₹199 and part as friends. */
function SceneDecline() {
  return (
    <Room door="right">
      <WashingMachine x={40} />
      <Customer
        x={250}
        left={[[-26, -156], [-34, -120], [-36, -92]]}
        right={[[26, -156], [46, -132], [66, -140]]}
      />
      {/* the ₹199 note changing hands */}
      <g transform="translate(300 146) rotate(-8)"><g className="scene-bob">
        <rect width={64} height={36} rx={6} fill={C.mint} stroke={C.petrol} strokeWidth={2.5} />
        <text x={32} y={24} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.petrol} fontFamily="inherit">
          ₹199
        </text>
      </g></g>
      <Tech x={420} left={[[-28, -160], [-52, -140], [-62, -150]]} right={[[28, -160], [52, -190], [62, -226]]} />
      <g transform="translate(482 64)"><g className="scene-twinkle">
        <path d="M0 0 q8 -8 0 -16 M10 4 q12 -12 0 -26" fill="none" stroke={C.muted} strokeWidth={3} strokeLinecap="round" />
      </g></g>
    </Room>
  );
}

export const SCENES = [SceneVisit, SceneEstimate, SceneGoAhead, SceneDecline];

export function Scene({ index }: { index: number }) {
  const S = SCENES[index];
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" role="presentation" focusable="false">
      <S />
    </svg>
  );
}
