// FlashCard.tsx
import React, { useState } from "react";

const FlashCard = ({ word, meaning }: { word: string; meaning: string }) => {
  const [showMeaning, setShowMeaning] = useState(false);

  const speakWord = () => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="border p-6 rounded-xl shadow-lg text-center">
      <h2 className="text-2xl font-bold mb-4">{word}</h2>
      {showMeaning && <p className="text-lg text-gray-700">{meaning}</p>}
      <div className="flex justify-center gap-4 mt-4">
        <button onClick={speakWord} className="bg-blue-500 text-white px-4 py-2 rounded">
          발음 듣기
        </button>
        <button onClick={() => setShowMeaning(!showMeaning)} className="bg-green-500 text-white px-4 py-2 rounded">
          {showMeaning ? "정답 숨기기" : "정답 보기"}
        </button>
      </div>
    </div>
  );
};

export default FlashCard;
