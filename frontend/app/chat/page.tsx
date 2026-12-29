
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hey! I'm Chakshu's AI portfolio assistant. Ask me anything about his skills, projects, education or achievements!",
    },
  ]);

  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage() {
    if (!question.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: question.trim(),
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setQuestion("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userMessage.content,
          history: messages.slice(1),
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to get a response from the AI.");
      }

      const data = await response.json();

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#101525] text-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <a
          href="/"
          className="text-xl font-black tracking-widest text-[#b5f36b]"
        >
          CHAKSHU
        </a>

        <a
          href="/"
          className="text-sm text-gray-400 hover:text-[#b5f36b]"
        >
          ← BACK TO HOME
        </a>
      </nav>

      {/* CHAT SECTION */}
      <section className="mx-auto flex max-w-4xl flex-col px-5 py-12">

        <p className="font-mono text-sm text-[#b5f36b]">
          // INTERACTIVE ZONE 01
        </p>

        <h1 className="mt-4 text-4xl font-black">
          CHAT WITH MY AI
        </h1>

        <p className="mt-3 text-gray-400">
          Curious about my work? Ask away.
        </p>

        {/* CHAT WINDOW */}
        <div className="mt-10 flex min-h-[450px] flex-col border border-white/10 bg-[#171f32]">

          {/* CHAT HEADER */}
          <div className="flex items-center gap-3 border-b border-white/10 p-5">
            <div className="h-3 w-3 rounded-full bg-[#b5f36b]" />

            <div>
              <p className="font-bold">CHAKSHU AI</p>
              <p className="font-mono text-xs text-gray-500">
                POWERED BY GROQ
              </p>
            </div>
          </div>

          {/* MESSAGES */}
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-5">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] p-4 ${
                    message.role === "user"
                      ? "bg-[#b5f36b] text-black"
                      : "border border-white/10 bg-[#101525] text-gray-200"
                  }`}
                >
                  <p className="mb-2 font-mono text-xs opacity-60">
                    {message.role === "user" ? "YOU" : "CHAKSHU AI"}
                  </p>

                  <p className="whitespace-pre-wrap text-sm leading-7">
                    {message.content}
                  </p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="text-sm text-[#b5f36b]">
                AI IS THINKING...
              </div>
            )}

          </div>

          {/* ERROR */}
          {error && (
            <p className="px-5 text-sm text-red-400">
              {error}
            </p>
          )}

          {/* INPUT */}
          <div className="flex gap-3 border-t border-white/10 p-4">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask me anything..."
              disabled={loading}
              className="min-w-0 flex-1 bg-[#101525] px-4 py-3 text-sm outline-none placeholder:text-gray-600 focus:ring-1 focus:ring-[#b5f36b]"
            />

            <button
              onClick={sendMessage}
              disabled={loading || !question.trim()}
              className="bg-[#b5f36b] px-5 font-bold text-black transition hover:bg-[#a2df58] disabled:cursor-not-allowed disabled:opacity-40"
            >
              SEND →
            </button>
          </div>

        </div>

        <p className="mt-4 text-center font-mono text-xs text-gray-600">
          ASK ABOUT PROJECTS · SKILLS · EDUCATION · ACHIEVEMENTS
        </p>

      </section>
    </main>
  );
}
