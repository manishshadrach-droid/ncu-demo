"use client";

import MessageBubble from "./MessageBubble";
import InputBox from "./InputBox";
import { useState, useEffect, useCallback } from "react";

type Result = {
  model: string;
  text: string;
  tokens: number;
  latency: number;
  cost: number;
  ncu: number;
  efficiency?: number;
};

type Message = {
  role: "user" | "bot";
  text?: string;
  results?: Result[];
};

export default function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [openMetrics, setOpenMetrics] = useState<number | null>(null);

  const handleSend = useCallback(async (input: string) => {
    const userMsg: Message = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      const botMsg: Message = {
        role: "bot",
        results: data.results,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Something went wrong." },
      ]);
    }
  }, []);

  useEffect(() => {
    const handler = (e: any) => handleSend(e.detail);
    document.addEventListener("chat-send", handler);
    return () => document.removeEventListener("chat-send", handler);
  }, [handleSend]);

  return (
    <div className="flex flex-col max-w-2xl mx-auto w-full h-full">
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {messages.map((msg, i) => {

          const enrichedResults: Result[] = (msg.results || []).map((r) => ({
            ...r,
            efficiency:
              r.cost > 0 && r.latency > 0
                ? r.ncu / (r.cost * r.latency)
                : 0
          }));

          const totalCost = enrichedResults.reduce((sum, r) => sum + r.cost, 0);

          const avgLatency =
            enrichedResults.length > 0
              ? Math.round(
                  enrichedResults.reduce((sum, r) => sum + r.latency, 0) /
                    enrichedResults.length
                )
              : 0;

          const bestModel =
            enrichedResults.length > 0
              ? enrichedResults.reduce((prev, curr) =>
                  curr.efficiency! > prev.efficiency! ? curr : prev
                )
              : null;

          return (
            <div key={i}>
              
              {/* USER MESSAGE */}
              {msg.text && (
                <MessageBubble role={msg.role} text={msg.text} />
              )}

              {/* SUMMARY BAR */}
              {enrichedResults.length > 0 && (
                <div className="mb-4 p-4 rounded-xl bg-white border shadow-sm flex flex-wrap gap-4 justify-between items-center">
                  <div className="text-sm">
                    <span className="text-gray-500">Best:</span>{" "}
                    <span className="font-semibold text-green-600">
                      {bestModel?.model}
                    </span>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-500">Cost:</span>{" "}
                    <span className="font-medium">
                      ${totalCost.toFixed(5)}
                    </span>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-500">Latency:</span>{" "}
                    <span className="font-medium">
                      {avgLatency} ms
                    </span>
                  </div>
                </div>
              )}

              {/* GRAPH */}
              {enrichedResults.length > 0 && (
                <div className="mb-6 p-4 bg-white border rounded-xl shadow-sm">
                  <div className="text-xs text-gray-500 mb-3">
                    Model Comparison
                  </div>

                  <div className="space-y-3">
                    {enrichedResults.map((r, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-xs mb-1">
                          <span>{r.model}</span>
                          <span>
                            NCU {r.ncu.toFixed(2)} | ${r.cost.toFixed(5)}
                          </span>
                        </div>

                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden flex">
                          <div
                            className="bg-blue-500"
                            style={{ width: `${Math.min(r.ncu * 10, 100)}%` }}
                          />
                          <div
                            className="bg-red-400 opacity-70"
                            style={{ width: `${Math.min(r.cost * 5000, 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* MODEL CARDS */}
              {enrichedResults.length > 0 && (
                <div className="space-y-5">
                  {enrichedResults.map((r, idx) => (
                    <div
                      key={idx}
                      className="relative rounded-2xl p-6 border shadow-sm bg-white overflow-hidden transition-all duration-300"
                    >

                      {/* HEADER */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold text-gray-900">
                          {r.model}
                        </div>

                        <button
                          onClick={() =>
                            setOpenMetrics(openMetrics === idx ? null : idx)
                          }
                          className="text-xs px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200"
                        >
                          {openMetrics === idx ? "Hide Metrics" : "View Metrics"}
                        </button>
                      </div>

                      {/* TEXT */}
                      <div
                        className={`space-y-3 text-[15px] leading-7 text-gray-800 pr-28 transition-all ${
                          openMetrics === idx ? "opacity-70" : "opacity-100"
                        }`}
                      >
                        {r.text.split("\n").map((line, j) => (
                          <p key={j}>{line}</p>
                        ))}
                      </div>

                      {/* METRICS PANEL */}
                      <div
                        className={`absolute top-0 right-0 h-full w-64 bg-white border-l shadow-lg p-5
                        transition-all duration-300
                        ${
                          openMetrics === idx
                            ? "translate-x-0 opacity-100"
                            : "translate-x-full opacity-0"
                        }`}
                      >
                        <div className="text-xs font-semibold text-gray-400 mb-4 uppercase">
                          Metrics
                        </div>

                        <div className="space-y-4 text-sm">
                          <div>Efficiency: {r.efficiency?.toFixed(4)}</div>
                          <div>Tokens: {r.tokens}</div>
                          <div>Latency: {r.latency} ms</div>
                          <div>Cost: ${r.cost.toFixed(5)}</div>
                          <div>NCU: {r.ncu.toFixed(2)}</div>
                        </div>
                      </div>

                      {/* PROGRESS */}
                      <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${Math.min(r.ncu * 10, 100)}%` }}
                        />
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* INPUT */}
      <div className="border-t p-3 bg-white">
        <InputBox onSend={handleSend} />
      </div>

    </div>
  );
}