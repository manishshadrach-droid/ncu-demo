"use client";

type Chat = {
  id: number;
  title: string;
};

export default function Sidebar({
  chats,
  activeChat,
  setActiveChat,
  createNewChat,
}: {
  chats: Chat[];
  activeChat: number;
  setActiveChat: (id: number) => void;
  createNewChat: () => void;
}) {
  return (
    <div className="w-64 bg-black text-white flex flex-col h-full">

      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-800">
        <div className="text-xl font-bold">NCU</div>
        <div className="text-xs text-gray-400">
          The True Computing Unit
        </div>
      </div>

      {/* New Chat */}
      <div className="p-4">
        <button
          onClick={createNewChat}
          className="w-full bg-white text-black py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
        >
          + New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-2">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => setActiveChat(chat.id)}
            className={`px-3 py-2 rounded-lg cursor-pointer text-sm mb-1 ${
              activeChat === chat.id
                ? "bg-gray-800"
                : "hover:bg-gray-900"
            }`}
          >
            {chat.title}
          </div>
        ))}
      </div>

    </div>
  );
}