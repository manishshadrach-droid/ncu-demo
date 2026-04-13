"use client";

import { useState } from "react";
import ChatContainer from "@/components/ChatContainer";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  const [chats, setChats] = useState([
    { id: 1, title: "New Chat" },
  ]);

  const [activeChat, setActiveChat] = useState(1);
  const [hasStarted, setHasStarted] = useState(false);
  const [input, setInput] = useState("");

  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
    };

    setChats((prev) => [newChat, ...prev]);
    setActiveChat(newChat.id);
    setHasStarted(false);
  };

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <Sidebar
        chats={chats}
        activeChat={activeChat}
        setActiveChat={setActiveChat}
        createNewChat={createNewChat}
      />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col bg-gray-50">

        {!hasStarted ? (
          <div className="flex flex-col items-center justify-center h-full px-4">

            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Tokens don’t measure intelligence.
            </h1>

            <p className="text-gray-600 mb-6 text-center">
              Same tokens can hide massively different compute. NCU exposes the truth.
            </p>

            <div className="w-full max-w-xl flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 border rounded-full px-4 py-3"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setHasStarted(true);
                    setTimeout(() => {
                      document.dispatchEvent(
                        new CustomEvent("chat-send", { detail: input })
                      );
                    }, 100);
                  }
                }}
              />

              <button
                className="bg-black text-white px-4 py-2 rounded-full"
                onClick={() => {
                  setHasStarted(true);
                  setTimeout(() => {
                    document.dispatchEvent(
                      new CustomEvent("chat-send", { detail: input })
                    );
                  }, 100);
                }}
              >
                Send
              </button>
            </div>

          </div>
        ) : (
          <ChatContainer key={activeChat} />
        )}

      </div>
    </div>
  );
}