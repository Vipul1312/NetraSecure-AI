import { useState, useRef, useEffect } from "react";
import { FiSend, FiCpu, FiUser } from "react-icons/fi";
import API from "../config/api";
import SectionTitle from "./SectionTitle";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! I am the NetraSecure AI assistant. Ask me anything about staying safe online." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    const current = input;
    setInput("");
    setLoading(true);
    try {
      const res = await API.post("/chat", { message: current });
      setMessages((prev) => [...prev, { sender: "bot", text: res.data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { sender: "bot", text: "Sorry, something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <section id="chatbot" className="relative py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionTitle
          badge="AI Chatbot"
          title={<>Ask the <span className="gradient-text">AI Assistant</span></>}
          subtitle="Get instant answers to your cybersecurity questions."
        />
        <div className="rounded-2xl bg-card border border-white/5 shadow-glow overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-white/5 bg-surface">
            <FiCpu className="text-neon text-xl" />
            <span className="font-semibold">NetraSecure Assistant</span>
            <span className="ml-auto flex items-center gap-1 text-xs text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-400" /> Online
            </span>
          </div>

          <div className="h-80 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.sender === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-9 h-9 flex items-center justify-center rounded-full shrink-0 ${m.sender === "user" ? "bg-accent/20 text-accent" : "bg-neon/20 text-neon"}`}>
                  {m.sender === "user" ? <FiUser /> : <FiCpu />}
                </div>
                <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${m.sender === "user" ? "bg-accent/20 text-gray-100" : "bg-base text-gray-300"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <p className="text-gray-500 text-sm pl-12">Assistant is typing...</p>}
            <div ref={endRef} />
          </div>

          <div className="flex gap-3 p-4 border-t border-white/5 bg-surface">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Type your question..."
              className="flex-1 px-4 py-3 rounded-xl bg-base border border-white/10 focus:border-neon focus:outline-none text-gray-200"
            />
            <button
              onClick={sendMessage}
              className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-neon to-accent text-base hover:opacity-90 transition"
            >
              <FiSend />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
