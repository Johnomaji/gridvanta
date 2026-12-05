/** Illustrations for the three Technology cards. Drawn for this site. */

export function VisionArt() {
  return (
    <svg viewBox="0 0 400 400" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="ta-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13201a" />
          <stop offset="1" stopColor="#0b100e" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#ta-sky)" />
      <path d="M0 96H400" stroke="#5d7064" strokeWidth="3" />
      <g fill="#7F8F85">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x="150" y={110 + i * 34} width="100" height="24" rx="12" />
        ))}
      </g>
      <rect x="196" y="96" width="8" height="220" fill="#5d7064" />
      <path
        d="M186 180l-12 16 14 10-10 20"
        fill="none"
        stroke="#E5673F"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g fill="none" stroke="#E5673F" strokeWidth="2.5">
        <path d="M132 160v-14h14M254 146h14v14M268 224v14h-14M146 238h-14v-14" />
      </g>
      <rect x="132" y="120" width="120" height="20" rx="3" fill="#E5673F" />
      <text
        x="140"
        y="134"
        fontFamily="var(--font-roboto-mono)"
        fontSize="11"
        fill="#0d1210"
        fontWeight="700"
      >
        CRACK 0.93
      </text>
      <rect x="20" y="20" width="360" height="2" fill="#E9B824" opacity=".7">
        <animate attributeName="y" values="20;378;20" dur="5s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

export function PriorityArt() {
  const rows = [
    ["HIGH", 0.88, "#E5673F"],
    ["MED", 0.64, "#E9B824"],
    ["MED", 0.52, "#E9B824"],
    ["LOW", 0.31, "#4CC38A"],
  ] as const;
  return (
    <svg viewBox="0 0 400 400" className="size-full" aria-hidden="true">
      <rect width="400" height="400" fill="#0e1612" />
      {rows.map(([label, s, c], i) => (
        <g key={i} transform={`translate(40 ${70 + i * 66})`}>
          <rect
            width="320"
            height="50"
            rx="12"
            fill="#16221b"
            stroke={i === 0 ? "#E5673F" : "#232E28"}
          />
          <rect x="16" y="16" width="44" height="18" rx="9" fill={c} />
          <text
            x="24"
            y="29"
            fontFamily="var(--font-roboto-mono)"
            fontSize="10"
            fontWeight="700"
            fill="#0d1210"
          >
            {label}
          </text>
          <rect x="76" y="22" width="180" height="6" rx="3" fill="#232E28" />
          <rect x="76" y="22" width={180 * s} height="6" rx="3" fill={c}>
            <animate
              attributeName="width"
              values={`0;${180 * s};${180 * s}`}
              keyTimes="0;.3;1"
              dur="6s"
              repeatCount="indefinite"
            />
          </rect>
          <text
            x="300"
            y="30"
            textAnchor="end"
            fontFamily="var(--font-roboto-mono)"
            fontSize="13"
            fill="#E9ECE4"
          >
            {s.toFixed(2)}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function TwinArt() {
  // An isometric wireframe tower, the digital twin.
  const iso = (x: number, y: number, z: number) => [200 + (x - y) * 0.87, 300 + (x + y) * 0.5 - z];
  const p = (x: number, y: number, z: number) => iso(x, y, z).join(",");
  const lv = [0, 60, 120, 170, 210];
  const w = [44, 34, 24, 16, 10];
  return (
    <svg viewBox="0 0 400 400" className="size-full" aria-hidden="true">
      <rect width="400" height="400" fill="#0e1612" />
      <g stroke="#1f2c25">
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => (
          <g key={k}>
            <line
              x1={iso(k * 30, -120, 0)[0]}
              y1={iso(k * 30, -120, 0)[1]}
              x2={iso(k * 30, 120, 0)[0]}
              y2={iso(k * 30, 120, 0)[1]}
            />
            <line
              x1={iso(-120, k * 30, 0)[0]}
              y1={iso(-120, k * 30, 0)[1]}
              x2={iso(120, k * 30, 0)[0]}
              y2={iso(120, k * 30, 0)[1]}
            />
          </g>
        ))}
      </g>
      <g fill="none" stroke="#4CC38A" strokeWidth="1.6" strokeLinejoin="round">
        {lv.map((z, i) => (
          <polygon
            key={z}
            points={[
              p(-w[i], -w[i], z),
              p(w[i], -w[i], z),
              p(w[i], w[i], z),
              p(-w[i], w[i], z),
            ].join(" ")}
          />
        ))}
        {[
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ].map(([sx, sy]) => (
          <polyline
            key={`${sx}${sy}`}
            points={lv.map((z, i) => p(sx * w[i], sy * w[i], z)).join(" ")}
          />
        ))}
        <polyline points={[p(-70, 0, 170), p(70, 0, 170)].join(" ")} />
        <polyline points={[p(-56, 0, 120), p(56, 0, 120)].join(" ")} />
      </g>
      <circle cx={iso(70, 0, 170)[0]} cy={iso(70, 0, 170)[1]} r="7" fill="#E5673F" />
      <circle
        cx={iso(70, 0, 170)[0]}
        cy={iso(70, 0, 170)[1]}
        r="16"
        fill="none"
        stroke="#E5673F"
        className="origin-center animate-ping-soft [transform-box:fill-box]"
      />
    </svg>
  );
}
