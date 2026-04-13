"use client";

import { useState } from "react";

export default function InputBox({ onSend }: { onSend: (input: string) => void }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    onSend(input);
    setInput("");
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask anything..."
        className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none"
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSend();
        }}
      />

      <button
        onClick={handleSend}
        className="bg-black text-white px-4 py-2 rounded-full"
      >
        Send
      </button>
    </div>
  );
}