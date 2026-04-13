export default function MessageBubble({
  role,
  text,
}: {
  role: "user" | "bot";
  text: string;
}) {
  return (
    <div className={`my-3 ${role === "user" ? "text-right" : "text-left"}`}>
      <div
        className={`inline-block px-4 py-2 rounded-xl max-w-[80%] ${
          role === "user"
            ? "bg-black text-white"
            : "bg-gray-100 text-gray-800"
        }`}
      >
        {text}
      </div>
    </div>
  );
}