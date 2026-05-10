"use client";

export function NoiseBg() {
  return (
    <>
      {/* Dot grid */}
      <div
        className="dot-grid fixed inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      />
      {/* Noise overlay */}
      <div className="noise-overlay" />
    </>
  );
}
