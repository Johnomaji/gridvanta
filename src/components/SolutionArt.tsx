/** Illustrations for the three asset tabs. Drawn for this site (the first is the original hero art). */

function Tower({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 50)`} fill="none" stroke="#9DB0A3" strokeWidth="2">
      <path d="M0 0 -22 190M0 0 22 190M-10 90h20M-16 140h32M-34 18h68M-26 44h52" />
      <path d="M-34 18v10M34 18v10M-26 44v10M26 44v10" />
    </g>
  );
}

export function PowerArt() {
  return (
    <svg
      viewBox="0 0 420 340"
      className="size-full"
      role="img"
      aria-label="Transmission towers with flagged faults"
    >
      <rect width="420" height="340" fill="#101A15" />
      <Tower x={120} />
      <Tower x={310} />
      <path
        d="M86 68Q215 130 276 68M154 68Q232 120 344 68"
        fill="none"
        stroke="#5d7064"
        strokeWidth="1.6"
      />
      <path
        d="M86 68Q215 130 276 68M154 68Q232 120 344 68"
        fill="none"
        stroke="#E9B824"
        strokeWidth="1.6"
        strokeDasharray="6 8"
        opacity=".8"
      >
        <animate
          attributeName="stroke-dashoffset"
          values="0;-28"
          dur="1.4s"
          repeatCount="indefinite"
        />
      </path>
      <circle
        cx="86"
        cy="78"
        r="12"
        fill="none"
        stroke="#E9B824"
        strokeWidth="2"
        className="origin-center animate-ping-soft [transform-box:fill-box]"
      />
      <circle cx="86" cy="78" r="5" fill="#E9B824" />
      <circle
        cx="344"
        cy="104"
        r="12"
        fill="none"
        stroke="#E9B824"
        strokeWidth="2"
        className="origin-center animate-ping-soft [transform-box:fill-box]"
        style={{ animationDelay: ".7s" }}
      />
      <circle cx="344" cy="104" r="5" fill="#E5673F" />
      <path d="M30 290h360" stroke="#232E28" strokeWidth="2" />
      <g fontFamily="var(--font-roboto-mono)" fontSize="10" fill="#E9ECE4">
        <rect x="24" y="22" width="150" height="26" rx="6" fill="#111815" stroke="#232E28" />
        <text x="36" y="39">
          CRACK · SEV 0.87
        </text>
        <rect x="246" y="300" width="150" height="26" rx="6" fill="#111815" stroke="#232E28" />
        <text x="258" y="317">
          HOT JOINT · +34°C
        </text>
      </g>
    </svg>
  );
}

export function PipelineArt() {
  return (
    <svg viewBox="0 0 420 340" className="size-full" aria-hidden="true">
      <rect width="420" height="340" fill="#101A15" />
      <path
        d="M0 230C90 200 140 250 220 220S350 170 420 190"
        fill="none"
        stroke="#1f2c25"
        strokeWidth="60"
        strokeLinecap="round"
      />
      <path
        d="M0 230C90 200 140 250 220 220S350 170 420 190"
        fill="none"
        stroke="#7F8F85"
        strokeWidth="14"
      />
      <path
        d="M0 230C90 200 140 250 220 220S350 170 420 190"
        fill="none"
        stroke="#9DB0A3"
        strokeWidth="2"
        transform="translate(0 -5)"
        opacity=".6"
      />
      {[70, 160, 250, 340].map((x, i) => (
        <rect
          key={x}
          x={x}
          y={[204, 228, 208, 180][i]}
          width="8"
          height="26"
          rx="2"
          fill="#5d7064"
        />
      ))}
      <ellipse cx="160" cy="236" rx="22" ry="12" fill="#B5532E" opacity=".85" />
      <g fill="none" stroke="#E5673F" strokeWidth="2">
        <path d="M128 214v-12h12M180 202h12v12M192 250v12h-12M140 262h-12v-12" />
      </g>
      <rect x="128" y="176" width="134" height="20" rx="3" fill="#E5673F" />
      <text
        x="136"
        y="190"
        fontFamily="var(--font-roboto-mono)"
        fontSize="10"
        fontWeight="700"
        fill="#0d1210"
      >
        COATING LOSS 0.71
      </text>
      <path d="M300 120l40-20 40 14" fill="none" stroke="#4CC38A" strokeDasharray="4 4" />
      <text x="282" y="96" fontFamily="var(--font-roboto-mono)" fontSize="10" fill="#4CC38A">
        RIGHT-OF-WAY · CLEAR
      </text>
      <rect x="20" y="30" width="2" height="280" fill="#E9B824" opacity=".7">
        <animate attributeName="x" values="20;398;20" dur="6s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

export function GeoArt() {
  return (
    <svg viewBox="0 0 420 340" className="size-full" aria-hidden="true">
      <defs>
        <radialGradient id="sa-hot">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".35" stopColor="#E9B824" />
          <stop offset=".75" stopColor="#E5673F" stopOpacity=".4" />
          <stop offset="1" stopColor="#E5673F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="340" fill="#1c100d" />
      <path d="M0 270h420" stroke="#3a241c" strokeWidth="2" />
      <g fill="none" stroke="#c98b74" strokeWidth="2" opacity=".75">
        <rect x="60" y="190" width="90" height="80" rx="4" />
        <path d="M150 220h110v-40h60M150 245h150" />
        <rect x="300" y="150" width="56" height="120" rx="28" />
      </g>
      <circle cx="260" cy="220" r="34" fill="url(#sa-hot)" />
      <g fill="#c98b74" opacity=".35">
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={328} cy={120} rx="22" ry="14">
            <animate
              attributeName="cy"
              values="140;40"
              dur="4s"
              begin={`${i * 1.3}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values=".6;0"
              dur="4s"
              begin={`${i * 1.3}s`}
              repeatCount="indefinite"
            />
          </ellipse>
        ))}
      </g>
      <rect x="196" y="160" width="134" height="20" rx="3" fill="#E5673F" />
      <text
        x="204"
        y="174"
        fontFamily="var(--font-roboto-mono)"
        fontSize="10"
        fontWeight="700"
        fill="#0d1210"
      >
        THERMAL ANOMALY
      </text>
    </svg>
  );
}
