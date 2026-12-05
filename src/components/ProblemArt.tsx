/** Illustrations for the four problem cards. Drawn for this site; dark in both themes. */

const towers = [
  [40, 420],
  [78, 380],
  [112, 352],
  [150, 330],
  [196, 318],
  [240, 300],
  [278, 268],
  [306, 230],
  [326, 196],
  [350, 168],
  [372, 140],
  [386, 112],
  [398, 88],
];

export function ScaleArt() {
  return (
    <svg
      viewBox="0 0 400 520"
      className="size-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="520" fill="#0e1612" />
      <g fill="none" stroke="#1f2c25" strokeWidth="1.2">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d={`M-20 ${120 + i * 50}C80 ${90 + i * 52} 160 ${170 + i * 44} 420 ${60 + i * 56}`}
          />
        ))}
      </g>
      <polyline
        points={towers.map((t) => t.join(",")).join(" ")}
        fill="none"
        stroke="#3d5246"
        strokeWidth="2"
        strokeDasharray="2 6"
      />
      {towers.map(([x, y], i) => {
        const sampled = i === 2 || i === 7;
        return (
          <g key={i}>
            {sampled && (
              <circle
                cx={x}
                cy={y}
                r="14"
                fill="none"
                stroke="#E9B824"
                strokeOpacity=".5"
                className="origin-center animate-ping-soft [transform-box:fill-box]"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            )}
            <circle cx={x} cy={y} r={sampled ? 6 : 4} fill={sampled ? "#E9B824" : "#3d5246"} />
          </g>
        );
      })}
    </svg>
  );
}

export function ReviewArt() {
  const cells = Array.from({ length: 48 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 400 520"
      className="size-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="520" fill="#0e1612" />
      {cells.map((i) => {
        const x = 26 + (i % 6) * 60,
          y = 40 + Math.floor(i / 6) * 52;
        const flagged = i === 9 || i === 26 || i === 40;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width="50"
              height="42"
              rx="5"
              fill={flagged ? "#2a1511" : "#16221b"}
              stroke={flagged ? "#E5673F" : "#232E28"}
            />
            <path
              d={`M${x + 6} ${y + 32}l10-10 8 6 10-12 10 16`}
              fill="none"
              stroke={flagged ? "#E5673F" : "#2f3d35"}
              strokeWidth="1.5"
            />
          </g>
        );
      })}
      <rect x="20" y="36" width="360" height="4" fill="#E9B824" opacity=".8">
        <animate attributeName="y" values="36;452;36" dur="6s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

export function LateArt() {
  return (
    <svg
      viewBox="0 0 400 520"
      className="size-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="pa-heat">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".3" stopColor="#E9B824" />
          <stop offset=".7" stopColor="#E5673F" stopOpacity=".45" />
          <stop offset="1" stopColor="#E5673F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="520" fill="#1a0f0c" />
      <path d="M-10 110H410" stroke="#6b4a3e" strokeWidth="6" />
      <circle
        cx="200"
        cy="110"
        r="78"
        fill="url(#pa-heat)"
        className="origin-center [transform-box:fill-box] motion-safe:animate-[pulse_3s_ease-in-out_infinite]"
      />
      <g transform="translate(0 -150)">
        <g fontFamily="var(--font-roboto-mono)" fontSize="12" fill="#8E9B93" letterSpacing="1.5">
          <text x="40" y="460">
            JAN
          </text>
          <text x="186" y="460">
            JUN
          </text>
          <text x="330" y="460">
            NOV
          </text>
        </g>
        <path d="M40 330H360M40 390H360" stroke="#33221c" />
        <polyline
          points="54,410 200,372 344,300"
          fill="none"
          stroke="#E5673F"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {[
          [54, 410],
          [200, 372],
          [344, 300],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="6" fill="#E5673F" />
        ))}
        <text x="250" y="288" fill="#E9B824" fontFamily="var(--font-roboto-mono)" fontSize="13">
          +34 °C
        </text>
      </g>
    </svg>
  );
}

export function SkillsArt() {
  return (
    <svg
      viewBox="0 0 400 520"
      className="size-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="520" fill="#0e1612" />
      <g fill="none" stroke="#4a5d52" strokeWidth="2">
        <path d="M200 40 150 470M200 40 250 470M120 100h160M138 160h124M168 260h64M180 360h40" />
        <path
          d="M150 470 238 360 162 260 250 160 128 100M250 470 162 360 238 260 150 160 272 100"
          strokeOpacity=".45"
        />
      </g>
      <path
        d="M150 470C120 380 260 300 200 120"
        fill="none"
        stroke="#E9B824"
        strokeWidth="2"
        strokeDasharray="5 7"
      />
      <circle cx="200" cy="120" r="9" fill="#E9B824" />
      <circle
        cx="200"
        cy="120"
        r="22"
        fill="none"
        stroke="#E5673F"
        className="origin-center animate-ping-soft [transform-box:fill-box]"
      />
      <g transform="translate(272 392)">
        <rect
          x="0"
          y="0"
          width="92"
          height="44"
          rx="18"
          fill="none"
          stroke="#4CC38A"
          strokeWidth="2"
        />
        <circle cx="28" cy="22" r="9" fill="none" stroke="#4CC38A" strokeWidth="2" />
        <circle cx="64" cy="22" r="9" fill="none" stroke="#4CC38A" strokeWidth="2" />
      </g>
    </svg>
  );
}
