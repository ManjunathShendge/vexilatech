/** Sparse floating particles. Positions come from a seeded generator so server and client render identically. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seeded(42);
const particles = Array.from({ length: 34 }, () => ({
  left: rand() * 100,
  top: 20 + rand() * 70,
  size: rand() > 0.85 ? 2 : 1,
  o: 0.25 + rand() * 0.55,
  t: 10 + rand() * 14,
  d: -rand() * 20,
  dx: (rand() - 0.5) * 40,
}));

export function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle absolute rounded-full bg-white"
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              "--o": p.o,
              "--t": `${p.t}s`,
              "--d": `${p.d}s`,
              "--dx": `${p.dx}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
