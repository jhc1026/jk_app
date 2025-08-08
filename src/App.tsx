import React from "react";
import FlashCard from "./FlashCard";
import MatchingGame from "./MatchingGame";

const sampleWords = [
  { word: "apple", meaning: "사과" },
  { word: "dog", meaning: "개" },
  { word: "book", meaning: "책" },
];

function App() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">영어 학습 게임</h1>

      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">📘 플래시카드</h2>
        {sampleWords.map((w, i) => (
          <FlashCard key={i} word={w.word} meaning={w.meaning} />
        ))}
      </div>

      <div className="mb-12">
        <MatchingGame />
      </div>
    </div>
  );
}

export default App;
