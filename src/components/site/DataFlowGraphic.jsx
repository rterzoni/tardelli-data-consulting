const OFFSETS = [-92, -70, -48, -26, -10, 10, 26, 48, 70, 92];
const COLORS = ["#5B93BE", "#008854", "#EFB529", "#7FB0D2", "#2E9E77"];

const NODES = [
  { cx: 210, cy: 58, r: 5 },
  { cx: 330, cy: 150, r: 7 },
  { cx: 520, cy: 96, r: 6 },
  { cx: 690, cy: 152, r: 8 },
  { cx: 880, cy: 60, r: 5 },
  { cx: 1010, cy: 118, r: 6 },
];

export default function DataFlowGraphic({ className = "" }) {
  return (
    <svg
      viewBox="0 0 1200 200"
      role="presentation"
      aria-hidden="true"
      className={`block h-auto w-full ${className}`}
    >
      {OFFSETS.map((offset, index) => (
        <path
          key={offset}
          d={`M0 ${100 + offset} C 340 ${100 + offset * 0.42} 460 100 600 100 C 740 100 860 ${
            100 + offset * 0.42
          } 1200 ${100 + offset}`}
          fill="none"
          stroke={COLORS[index % COLORS.length]}
          strokeWidth={index % 3 === 0 ? 1.4 : 1}
          strokeOpacity={0.2 + (10 - Math.abs(offset) / 12) / 40}
        />
      ))}
      {NODES.map((node) => (
        <circle
          key={`${node.cx}-${node.cy}`}
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill="#A9CBE4"
          fillOpacity="0.9"
        />
      ))}
      <circle cx="600" cy="100" r="9" fill="#EFB529" fillOpacity="0.9" />
      <circle cx="600" cy="100" r="17" fill="none" stroke="#EFB529" strokeOpacity="0.35" />
    </svg>
  );
}