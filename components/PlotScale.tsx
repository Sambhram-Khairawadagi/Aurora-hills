// Fixed projection and viewBox keep the three sizes visually comparable.
export function PlotScale({ width, depth }: { width: number; depth: number }) {
  const w = width * 2;
  const d = depth * 2;
  const grass = "grass-" + depth;
  const front = 150 + (d - w) / 2;
  const outline = `0,0 ${w},${-w / 2} ${w - d},${-(d + w) / 2} ${-d},${-d / 2}`;
  return (
    <svg viewBox="24 20 252 170" aria-hidden="true" className="w-full max-w-xs mx-auto">
      <defs>
        <linearGradient id={grass} x2="1" y2="1">
          <stop stopColor="#d6dba1" />
          <stop offset="1" stopColor="#789d66" />
        </linearGradient>
      </defs>
      <g transform={`translate(${front} 151)`}>
        <polygon points={outline} transform="translate(8 12)" fill="#e8e8de" />
        <path d={`M0 0l${-d} ${-d / 2}v9L0 9Z`} fill="#ae8e61" />
        <path d={`M0 0l${w} ${-w / 2}v9L0 9Z`} fill="#745839" />
        <polygon points={outline} fill={`url(#${grass})`} stroke="#617b47" strokeWidth="1" />
        <g transform={`matrix(2 -1 -2 -1 0 0)`}>
          {Array.from({ length: depth / 10 }, (_, i) => (
            <rect key={i} y={i * 10} width={width} height={5} fill="white" opacity=".09" />
          ))}
        </g>
        {[
          [0, 0],
          [w, -w / 2],
          [-d, -d / 2],
          [w - d, -(w + d) / 2],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path d="M0 0l8 1" stroke="#314b3077" strokeWidth="3" />
            <path d="M0 0v-10" stroke="#224638" strokeWidth="4" />
            <path d="M0 -10v-4" stroke="#d99e46" strokeWidth="4" />
          </g>
        ))}
        <g fill="#25463b" fontSize="14" fontWeight="600" textAnchor="middle">
          {[
            [width, 26.565, 1],
            [depth, -26.565, -1],
          ].map(([n, a, sign]) => (
            <g key={n} transform={`translate(${sign * n} ${-n / 2 + 27}) rotate(${-a})`}>
              <path d={`M${-n * 1.118} -4H-20M20 -4H${n * 1.118}`} stroke="#8d956e" />
              <text>{n} ft</text>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
