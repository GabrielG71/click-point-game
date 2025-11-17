import React from "react";

interface ShopItem {
  id: string;
  emoji: string;
  price: number;
}

const ITEMS: ShopItem[] = [
  { id: "star", emoji: "⭐", price: 50 },
  { id: "fire", emoji: "🔥", price: 150 },
  { id: "heart", emoji: "💖", price: 300 },
  { id: "diamond", emoji: "💎", price: 800 },
  { id: "crown", emoji: "👑", price: 1500 },
];

export default function ShopModal({
  isOpen,
  onClose,
  score,
  purchases,
  onBuy,
  onEquip,
  equipped,
}: {
  isOpen: boolean;
  onClose: () => void;
  score: number;
  purchases: string[];
  onBuy: (id: string, price: number) => void;
  onEquip: (id: string) => void;
  equipped: string | null;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-6 rounded-2xl w-96 border border-white/10">
        <h2 className="text-white text-2xl font-bold mb-4 text-center">
          Emoji Shop
        </h2>

        <div className="flex flex-col gap-4">
          {ITEMS.map((item) => {
            const bought = purchases.includes(item.id);

            return (
              <div
                key={item.id}
                className="flex items-center justify-between bg-gray-800 p-4 rounded-xl"
              >
                <span className="text-3xl">{item.emoji}</span>

                {!bought && (
                  <button
                    disabled={score < item.price}
                    onClick={() => onBuy(item.id, item.price)}
                    className={`px-4 py-2 rounded-lg font-bold ${
                      score >= item.price
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-gray-600 cursor-not-allowed"
                    } text-white`}
                  >
                    Buy ({item.price})
                  </button>
                )}

                {bought && (
                  <button
                    onClick={() => onEquip(item.id)}
                    className={`px-4 py-2 rounded-lg font-bold ${
                      equipped === item.id
                        ? "bg-purple-700"
                        : "bg-purple-600 hover:bg-purple-700"
                    } text-white`}
                  >
                    {equipped === item.id ? "Equipped" : "Equip"}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-2 bg-red-600 hover:bg-red-700 transition text-white font-bold rounded-xl"
        >
          CLOSE
        </button>
      </div>
    </div>
  );
}
