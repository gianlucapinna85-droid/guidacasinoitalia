type WheelArtProps = { labels: string[]; rotation?: number; spinning?: boolean; onComplete?: () => void; miniature?: boolean };

function point(angle: number, radius: number) {
  const radians = angle * Math.PI / 180;
  return { x: 180 + radius * Math.cos(radians), y: 180 + radius * Math.sin(radians) };
}

export function FortuneWheelArt({ labels, rotation = 0, spinning = false, onComplete, miniature = false }: WheelArtProps) {
  return (
    <div className={`fortune-wheel-art ${miniature ? "fortune-wheel-mini" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 360 360" className="fortune-wheel-frame">
        <circle cx="180" cy="180" r="177" className="fortune-outer-rim" />
        <circle cx="180" cy="180" r="164" className="fortune-inner-rim" />
        {Array.from({ length: 24 }, (_, index) => {
          const p = point(index * 15 - 90, 171);
          return <circle key={index} cx={p.x} cy={p.y} r={3.2} className="fortune-rivet" />;
        })}
      </svg>
      <svg viewBox="0 0 360 360" className={`fortune-wheel-disc ${spinning ? "is-spinning" : ""}`} style={{ transform: `rotate(${rotation}deg)` }} onTransitionEnd={onComplete}>
        {labels.map((label, index) => {
          const size = 360 / labels.length;
          const start = point(index * size - 90 - size / 2, 157);
          const end = point(index * size - 90 + size / 2, 157);
          const text = point(index * size - 90, 111);
          return (
            <g key={`${index}-${label}`}>
              <path d={`M180 180 L${start.x} ${start.y} A157 157 0 ${size > 180 ? 1 : 0} 1 ${end.x} ${end.y} Z`} className={`fortune-sector fortune-sector-${index % 3}`} />
              {!miniature ? <text x={text.x} y={text.y} transform={`rotate(${index * size} ${text.x} ${text.y})`} className="fortune-sector-label" textAnchor="middle" dominantBaseline="middle">{label}</text> : null}
              <circle cx={point(index * size - 90, 143).x} cy={point(index * size - 90, 143).y} r={2.4} className="fortune-sector-star" />
            </g>
          );
        })}
      </svg>
      <svg viewBox="0 0 360 360" className="fortune-wheel-center">
        <circle cx="180" cy="180" r="41" className="fortune-hub-outer" />
        <circle cx="180" cy="180" r="34" className="fortune-hub-inner" />
        <path d="M180 157 L186 172 L202 173 L190 184 L194 201 L180 192 L166 201 L170 184 L158 173 L174 172 Z" className="fortune-hub-star" />
        {!miniature ? <path d="M167 5 L193 5 L180 36 Z" className="fortune-pointer" /> : null}
      </svg>
    </div>
  );
}