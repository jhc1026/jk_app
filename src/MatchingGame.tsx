// MatchingGame.tsx
import React, { useState } from "react";

const wordPairs = [
  { en: "문지권의 차", ko: "벤츠" },
  { en: "문지권의 집", ko: "영통" },
  { en: "문지권의 옷", ko: "폴로" },
];

const MatchingGame = () => {
  const [shuffledKorean, setShuffledKorean] = useState(
    wordPairs.map(w => w.ko).sort(() => Math.random() - 0.5)
  );
  const [matches, setMatches] = useState<{ [key: string]: string }>({});

  const handleMatch = (eng: string, kor: string) => {
    const correct = wordPairs.find(w => w.en === eng)?.ko === kor;
    if (correct) {
      setMatches(prev => ({ ...prev, [eng]: kor }));
    } else {
      alert("틀렸어요! 다시 시도해보세요.");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">단어 매칭 게임</h2>
      <div className="grid grid-cols-2 gap-4">
        {wordPairs.map(w => (
          <div key={w.en} className="border p-2">
            <p>{w.en}</p>
            <select
              onChange={e => handleMatch(w.en, e.target.value)}
              value={matches[w.en] || ""}
              className="mt-2"
            >
              <option value="">선택하세요</option>
              {shuffledKorean.map(k => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchingGame;
