"use client";
import { useState } from "react";

export default function MyPage() {
  const [input, setInput] = useState<string>("");
  const [answer, setAnswer] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const askAi = async () => {
    if(!input) return;

    setLoading(true);
    setAnswer("思考中...");

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setAnswer(`AIの回答: ｢${input}｣についてですね｡それは素晴らしい質問です!`);
    setLoading(false);
  };

  return(
    <div style={{ padding: "40px"}}>
      <h1>簡易AIチャット</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={loading}
        placeholder="質問を入力..."
      />
      <button onClick={askAi} disabled={loading}>
        {loading ? "考え中..." : "質問する"}
      </button>

      <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px"}}>
        <p>{answer}</p>
      </div>
    </div>
  )
}