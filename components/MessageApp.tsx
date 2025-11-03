'use client';
import { useState, useEffect } from "react";
import { postMessage, getAllMessages } from "@/lib/contract";

interface Message {
  sender: string;
  text: string;
  timestamp: bigint;
}

export default function MessageApp() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const loadMessages = async () => {
    try {
      const msgs = await getAllMessages();
      setMessages(msgs);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePost = async () => {
    if (!input.trim()) return alert("메시지를 입력하세요!");
    setLoading(true);
    try {
      await postMessage(input);
      setInput("");
      await loadMessages();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-200 via-white to-indigo-100 flex items-center justify-center">
      <div className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 p-8 rounded-2xl shadow-2xl max-w-2xl w-full mx-4">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-indigo-700 dark:text-indigo-300">
          🌐92313403 신지영의 블록체인 메시지 보드
        </h1>

        <div className="flex mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="블록체인에 남길 메시지를 입력하세요..."
            className="flex-grow border border-indigo-300 focus:ring-2 focus:ring-indigo-400 p-3 rounded-l-lg text-gray-700"
          />
          <button
            onClick={handlePost}
            disabled={loading}
            className={`px-6 rounded-r-lg font-semibold text-white transition-all ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-md"
            }`}
          >
            {loading ? "전송 중..." : "전송 🚀"}
          </button>
        </div>

        {messages.length === 0 ? (
          <p className="text-center text-gray-500 italic">
            아직 등록된 메시지가 없습니다.
          </p>
        ) : (
          <ul className="space-y-4">
            {[...messages]
              .reverse()
              .map((msg, i) => (
                <li
                  key={i}
                  className="bg-white/80 dark:bg-gray-700/70 border border-indigo-100 dark:border-gray-600 rounded-xl p-4 shadow-sm transition-transform hover:scale-[1.02]"
                >
                  <p className="text-gray-800 dark:text-gray-200 text-base mb-1">
                    💬 {msg.text}
                  </p>
                  <p className="text-xs text-gray-500">
                    From {msg.sender.slice(0, 6)}...{msg.sender.slice(-4)}
                  </p>
                </li>
              ))}
          </ul>
        )}

        <p className="text-center text-xs text-gray-400 mt-8">
          ⚡ 모든 메시지는 Sepolia 블록체인에 영구 기록됩니다.
        </p>
      </div>
    </div>
  );
}
