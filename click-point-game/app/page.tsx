"use client";

import React, { useState, useEffect } from "react";
import ClickButton from "./components/ClickButton";
import ScoreDisplay from "./components/ScoreDisplay";
import ShopButton from "./components/ShopButton";
import ShopModal from "./components/ShopModal";

export default function HomePage() {
  const [score, setScore] = useState(0);
  const [particles, setParticles] = useState<
    { id: number; x: number; y: number }[]
  >([]);

  const [shopOpen, setShopOpen] = useState(false);
  const [purchases, setPurchases] = useState<string[]>([]);
  const [equipped, setEquipped] = useState<string | null>(null);

  useEffect(() => {
    const savedScore = localStorage.getItem("score");
    if (savedScore) setScore(Number(savedScore));

    const savedPurchases = localStorage.getItem("purchases");
    if (savedPurchases) setPurchases(JSON.parse(savedPurchases));

    const savedEquipped = localStorage.getItem("equipped");
    if (savedEquipped) setEquipped(savedEquipped);
  }, []);

  const handleClick = () => {
    setScore((prev) => {
      const updated = prev + 1;
      localStorage.setItem("score", String(updated));
      return updated;
    });

    const newParticles = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));

    setParticles((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => !newParticles.some((np) => np.id === p.id))
      );
    }, 1000);
  };

  const handleBuy = (id: string, price: number) => {
    if (score < price) return;

    const newScore = score - price;
    setScore(newScore);
    localStorage.setItem("score", String(newScore));

    const updatedPurchases = [...purchases, id];
    setPurchases(updatedPurchases);
    localStorage.setItem("purchases", JSON.stringify(updatedPurchases));
  };

  const handleEquip = (id: string) => {
    setEquipped(id);
    localStorage.setItem("equipped", id);
  };

  const emojiMap: Record<string, string> = {
    star: "⭐",
    fire: "🔥",
    heart: "💖",
    diamond: "💎",
    crown: "👑",
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-blob" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute w-3 h-3 bg-gradient-to-r from-yellow-300 to-pink-300 rounded-full animate-ping"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        />
      ))}

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center gap-10 p-8">
        <ShopButton onOpen={() => setShopOpen(true)} />

        <ScoreDisplay
          score={score}
          emoji={equipped ? emojiMap[equipped] : null}
        />

        <ClickButton onClick={handleClick} />

        <p className="text-white/60 text-lg">Click and see it grow!</p>
      </div>

      <ShopModal
        isOpen={shopOpen}
        onClose={() => setShopOpen(false)}
        score={score}
        purchases={purchases}
        equipped={equipped}
        onBuy={handleBuy}
        onEquip={handleEquip}
      />

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
