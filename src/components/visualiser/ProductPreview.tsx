import type { VisualiserConfig } from "@/stores/visualiser-store";

// Scene colours for the illustrative preview (not theme colours).
const WALL = "#D9CFC4";
const BRICK_LINE = "#C7BBAE";
const FRAME_SHADOW = "rgba(0,0,0,0.18)";

function glassFill(glass: string) {
  if (glass === "Tinted") return "#5D6B74";
  if (glass === "Obscure") return "url(#obscure)";
  return "url(#glass)";
}

function shade(hex: string, amt: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `rgb(${r},${g},${b})`;
}

export function ProductPreview({ config, compact = false }: { config: VisualiserConfig; compact?: boolean }) {
  const { category, style, colourHex: col, hardwareHex: hw, glass, isDualColour, secondaryColourHex } = config;
  const frameCol = isDualColour && secondaryColourHex ? secondaryColourHex : col;
  const bars = glass === "Georgian bar";

  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label={`Preview: ${style} in ${config.colour}${isDualColour && config.secondaryColour ? ` & ${config.secondaryColour}` : ""}`}>
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DCE8EE" />
          <stop offset="0.45" stopColor="#B8CCD6" />
          <stop offset="0.5" stopColor="#EEF4F7" />
          <stop offset="1" stopColor="#9FB6C2" />
        </linearGradient>
        <pattern id="obscure" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#D5DEE2" />
          <circle cx="2" cy="2" r="1.4" fill="#E9EFF1" />
          <circle cx="6" cy="6" r="1.4" fill="#C3CED3" />
        </pattern>
        <pattern id="brick" width="60" height="24" patternUnits="userSpaceOnUse">
          <rect width="60" height="24" fill={WALL} />
          <path d="M0 12H60M0 24H60M30 0V12M0 12V24M60 12V24" stroke={BRICK_LINE} strokeWidth="1.5" />
        </pattern>
      </defs>
      {!compact && <rect width="400" height="500" fill="url(#brick)" />}

      {category === "doors" && <Door style={style} col={col} frameCol={frameCol} hw={hw} glass={glass} bars={bars} />}
      {category === "windows" && <Window style={style} col={col} frameCol={frameCol} hw={hw} glass={glass} bars={bars} />}
      {category === "garage-doors" && <Garage style={style} col={col} frameCol={frameCol} hw={hw} glass={glass} />}

      {!compact && <rect x="0" y="470" width="400" height="30" fill="#A79B8E" />}
    </svg>
  );
}

type P = { style: string; col: string; frameCol: string; hw: string; glass: string; bars?: boolean };

function Door({ style, col, frameCol, hw, glass, bars }: P) {
  const g = glassFill(glass);
  return (
    <g>
      {/* frame */}
      <rect x="110" y="60" width="180" height="410" fill={shade(frameCol, -25)} />
      <rect x="122" y="72" width="156" height="398" fill={col} stroke={FRAME_SHADOW} />
      {style === "Contemporary" && (
        <>
          <rect x="150" y="100" width="22" height="330" fill={g} stroke={shade(col, -30)} strokeWidth="3" />
          {[160, 220, 280, 340, 400].map((y) => (
            <line key={y} x1="182" x2="262" y1={y} y2={y} stroke={shade(col, -18)} strokeWidth="2" />
          ))}
          <rect x="250" y="190" width="8" height="150" rx="4" fill={hw} />
        </>
      )}
      {style === "Traditional" && (
        <>
          <rect x="142" y="92" width="116" height="110" fill={g} stroke={shade(col, -30)} strokeWidth="4" />
          {bars && (
            <path d="M200 92V202M142 147H258" stroke={col} strokeWidth="5" />
          )}
          {[
            [142, 225],
            [205, 225],
            [142, 345],
            [205, 345],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="53" height="105" fill={shade(col, 10)} stroke={shade(col, -30)} strokeWidth="3" />
          ))}
          <rect x="246" y="285" width="8" height="40" rx="3" fill={hw} />
          <rect x="176" y="300" width="48" height="10" rx="2" fill={hw} />
        </>
      )}
      {style === "Cottage" && (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={148 + i * 22} x2={148 + i * 22} y1="72" y2="470" stroke={shade(col, -20)} strokeWidth="2" />
          ))}
          <rect x="160" y="100" width="80" height="60" fill={g} stroke={shade(col, -30)} strokeWidth="4" />
          {bars && <path d="M200 100V160M160 130H240" stroke={col} strokeWidth="4" />}
          <circle cx="252" cy="290" r="8" fill={hw} />
          <rect x="170" y="380" width="60" height="10" rx="2" fill={hw} />
        </>
      )}
      {style === "Georgian" && (
        <>
          <path d="M110 60 Q200 -10 290 60Z" fill={shade(frameCol, -25)} />
          <path d="M125 58 Q200 5 275 58Z" fill={g} />
          {[0, 1].map((r) =>
            [0, 1].map((c) => <rect key={`${r}${c}`} x={142 + c * 63} y={92 + r * 100} width="53" height="85" fill={shade(col, 10)} stroke={shade(col, -30)} strokeWidth="3" />),
          )}
          {[0, 1].map((c) => (
            <rect key={c} x={142 + c * 63} y="300" width="53" height="150" fill={shade(col, 10)} stroke={shade(col, -30)} strokeWidth="3" />
          ))}
          <circle cx="200" cy="155" r="10" fill={hw} />
          <rect x="246" y="270" width="8" height="40" rx="3" fill={hw} />
        </>
      )}
    </g>
  );
}

function Window({ style, col, frameCol, hw, glass, bars }: P) {
  const g = glassFill(glass);
  const frame = (x: number, y: number, w: number, h: number) => (
    <>
      <rect x={x} y={y} width={w} height={h} fill={col} stroke={FRAME_SHADOW} />
      <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} fill={g} />
      {bars && (
        <path d={`M${x + w / 2} ${y + 14}V${y + h - 14}M${x + 14} ${y + h / 2}H${x + w - 14}`} stroke={col} strokeWidth="6" />
      )}
    </>
  );
  return (
    <g>
      <rect x="60" y="80" width="280" height="330" fill={shade(frameCol, -25)} />
      {style === "Casement" && (
        <>
          {frame(70, 90, 130, 310)}
          {frame(200, 90, 130, 310)}
          <rect x="186" y="230" width="6" height="34" rx="3" fill={hw} />
        </>
      )}
      {style === "Flush casement" && (
        <>
          <rect x="70" y="90" width="260" height="310" fill={col} />
          {frame(80, 100, 120, 290)}
          {frame(200, 100, 120, 290)}
          <rect x="190" y="235" width="6" height="30" rx="3" fill={hw} />
          <rect x="74" y="140" width="4" height="20" fill={hw} />
          <rect x="74" y="330" width="4" height="20" fill={hw} />
        </>
      )}
      {style === "Sliding sash" && (
        <>
          {frame(70, 90, 260, 160)}
          {frame(70, 240, 260, 160)}
          <rect x="70" y="236" width="260" height="10" fill={shade(frameCol, -15)} />
          <rect x="190" y="248" width="20" height="6" rx="2" fill={hw} />
          {!bars && <path d="M200 104V236M200 254V386" stroke={col} strokeWidth="5" />}
        </>
      )}
      {style === "Tilt & turn" && (
        <>
          {frame(70, 90, 260, 310)}
          <rect x="300" y="230" width="8" height="40" rx="3" fill={hw} />
        </>
      )}
      <rect x="50" y="410" width="300" height="14" fill={shade(frameCol, -10)} />
    </g>
  );
}

function Garage({ style, col, frameCol, hw, glass }: P) {
  const g = glassFill(glass);
  return (
    <g>
      <rect x="30" y="140" width="340" height="330" fill={shade(frameCol, -30)} />
      <rect x="44" y="154" width="312" height="316" fill={col} />
      {style === "Ribbed sectional" &&
        Array.from({ length: 13 }).map((_, i) => <line key={i} x1="44" x2="356" y1={170 + i * 24} y2={170 + i * 24} stroke={shade(col, -22)} strokeWidth="2" />)}
      {style === "Smooth sectional" &&
        [233, 312, 391].map((y) => <line key={y} x1="44" x2="356" y1={y} y2={y} stroke={shade(col, -22)} strokeWidth="2" />)}
      {style === "Roller" &&
        Array.from({ length: 40 }).map((_, i) => <line key={i} x1="44" x2="356" y1={158 + i * 8} y2={158 + i * 8} stroke={shade(col, -14)} strokeWidth="1.5" />)}
      {style === "Panelled up-and-over" &&
        [0, 1].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect key={`${r}${c}`} x={58 + c * 74} y={172 + r * 146} width="64" height="132" fill={shade(col, 10)} stroke={shade(col, -26)} strokeWidth="3" />
          )),
        )}
      {style !== "Roller" && glass !== "Clear" && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={70 + i * 72} y="176" width="56" height="18" fill={g} />
          ))}
        </g>
      )}
      <rect x="185" y="440" width="30" height="8" rx="3" fill={hw} />
    </g>
  );
}
