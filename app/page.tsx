import MessageApp from "@/components/MessageApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-tr from-indigo-300 via-white to-purple-200 flex flex-col items-center justify-center text-gray-800">
      {/* 헤더 */}
      <header className="w-full text-center py-6 bg-white/70 backdrop-blur-md shadow-md mb-8">
        <h1 className="text-4xl font-extrabold text-indigo-700 drop-shadow-sm">
          🪩 Web3.0 Message Board DApp
        </h1>
        <p className="text-gray-600 mt-2">
          블록체인 기반 개인 메시지 보드 — Sepolia Network
        </p>
      </header>

      {/* 본문 */}
      <section className="flex-grow flex items-center justify-center w-full">
        <MessageApp />
      </section>

      {/* 푸터 */}
      <footer className="w-full text-center py-6 mt-8 border-t border-indigo-200 bg-white/70 backdrop-blur-md">
        <p className="text-sm text-gray-500">
          👩‍💻 Created by <span className="font-semibold text-indigo-600">92313403 신지영</span> | 
          Web3.0 & Solidity Project
        </p>
        <p className="text-xs text-gray-400 mt-1">
          © 2025 Joongbu University · Sepolia Testnet
        </p>
      </footer>
    </main>
  );
}
