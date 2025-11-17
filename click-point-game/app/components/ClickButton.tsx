import React, { useState } from "react";

export default function ClickButton({ onClick }: { onClick: () => void }) {
  const [ripples, setRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newRipple = { id: Date.now(), x, y };
    setRipples((prev) => [...prev, newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);

    onClick();
  };

  return (
    <button
      onClick={handleClick}
      className="group relative w-80 h-80 rounded-full overflow-hidden transform transition-all duration-300 hover:scale-110 active:scale-95"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity animate-pulse" />

      <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-full" />

      <div className="absolute inset-2 bg-gradient-to-br from-purple-600 via-pink-600 to-cyan-600 rounded-full shadow-2xl" />

      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent rounded-full opacity-50 group-hover:opacity-70 transition-opacity" />

      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute w-4 h-4 bg-white/50 rounded-full animate-ping"
          style={{
            left: ripple.x - 8,
            top: ripple.y - 8,
          }}
        />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-5xl font-black text-white drop-shadow-2xl tracking-wider group-hover:scale-110 transition-transform">
          CLICK HERE
        </span>
      </div>

      <div className="absolute inset-0 rounded-full border-4 border-white/30 group-hover:border-white/50 transition-colors" />
    </button>
  );
}
