"use client";
import { useState } from "react";
import { ChatInput } from "@/components/ChatInput";
import { ChatAnswer } from "@/components/ChatAnswer";
import type { AskResponse } from "@/types/chat";

export default function MyPage() {
  const [input, setInput] = useState<string>("");
  const [answer, setAnswer] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const askAi = async () => {
    if (!input) return;

    try {
      setLoading(true);
      setAnswer("思考中...");

      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: input }),
      });

      if (!res.ok) {
        throw new Error("APIエラー");
      }

      const data: AskResponse = await res.json();
      setAnswer(data.answer);
    } catch (error) {
      setAnswer("通信に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>簡易AIチャット</h1>

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={askAi}
        disabled={loading}
      />

      <ChatAnswer answer={answer} />
    </div>
  );
}
