import React, { useEffect, useState } from 'react';
import './App.css';

type Memo = {
  text: string;
  timestamp: number;
};

function App() {
  const [memoList, setMemoList] = useState<Memo[]>([]);
  const [input, setInput] = useState('');

  // 저장된 메모 불러오기 (하루 넘으면 초기화)
  useEffect(() => {
    const stored = localStorage.getItem('fanclub-memos');
    const saved = stored ? JSON.parse(stored) : [];

    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    const latest = saved.length > 0 ? saved[0].timestamp : 0;

    if (now - latest < oneDay) {
      setMemoList(saved);
    } else {
      localStorage.removeItem('fanclub-memos');
    }
  }, []);

  // 변경되면 다시 저장
  useEffect(() => {
    localStorage.setItem('fanclub-memos', JSON.stringify(memoList));
  }, [memoList]);

  const handleSubmit = () => {
    if (input.trim() === '') return;

    const newMemo = {
      text: input,
      timestamp: Date.now(),
    };
    setMemoList([newMemo, ...memoList]);
    setInput('');
  };

  return (
    <div className="App">
      <h1>문지권의 팬클럽 💌</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="메시지를 입력하세요"
        style={{ width: '80%', padding: 10, fontSize: 16 }}
      />
      <br />
      <button
        onClick={handleSubmit}
        style={{
          marginTop: 10,
          padding: '10px 20px',
          fontSize: 16,
          backgroundColor: '#0070f3',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        작성
      </button>

      <ul style={{ marginTop: 30, listStyle: 'none', padding: 0 }}>
        {memoList.map((memo, idx) => (
          <li key={idx} style={{ marginBottom: 10 }}>
            {memo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
