import React from "react";

export default function ScoreDisplay({
  score,
  emoji,
}: {
  score: number;
  emoji: string | null;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      {emoji && <div className="text-6xl drop-shadow-2xl mb-2">{emoji}</div>}

      <div className="text-center text-white">
        <p className="text-xl font-bold tracking-wide">Score</p>
        <p className="text-4xl font-extrabold">{score.toLocaleString()}</p>
      </div>
    </div>
  );
}
