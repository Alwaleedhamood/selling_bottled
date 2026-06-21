"use client";

const BUBBLES = [
  { size: 12, left: "8%", delay: 0, duration: 14 },
  { size: 20, left: "22%", delay: 3, duration: 18 },
  { size: 8, left: "45%", delay: 1, duration: 12 },
  { size: 16, left: "62%", delay: 5, duration: 16 },
  { size: 10, left: "78%", delay: 2, duration: 13 },
  { size: 24, left: "88%", delay: 4, duration: 20 },
  { size: 14, left: "35%", delay: 6, duration: 15 },
  { size: 18, left: "55%", delay: 7, duration: 17 },
];

export function WaterBubbles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          className="water-bubble"
          style={{
            width: b.size,
            height: b.size,
            left: b.left,
            bottom: "-5%",
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
