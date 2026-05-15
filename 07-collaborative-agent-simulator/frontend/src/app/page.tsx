"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Loader2, Bot, ShieldAlert, Cpu } from "lucide-react";
import gsap from "gsap";

type Message = {
  name?: string;
  role: string;
  content: string;
};

export default function Home() {
  const [prompt, setPrompt] = useState("Write a Python script to calculate the Fibonacci sequence, then review it, fix any issues, and execute it to print the first 10 numbers.");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial entrance animation
    gsap.fromTo(
      ".animate-in",
      { y: 40, opacity: 0, rotateX: 10 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      gsap.fromTo(
        ".message-enter",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out", stagger: 0.1 }
      );
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSimulate = async () => {
    setLoading(true);
    setMessages([]);
    
    try {
      const response = await fetch("http://localhost:8001/api/simulate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });
      
      const data = await response.json();
      if (data.messages) {
        setMessages(data.messages);
      }
    } catch (error) {
      console.error("Simulation failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (name: string) => {
    if (name === "Coder") return <Cpu className="w-5 h-5 text-onyx-teal" />;
    if (name === "Reviewer") return <ShieldAlert className="w-5 h-5 text-onyx-navy" />;
    return <Bot className="w-5 h-5 text-onyx-stone" />;
  };

  return (
    <main className="min-h-screen p-8 md:p-24 overflow-hidden relative" ref={containerRef}>
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-onyx-teal/10 blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-onyx-navy/10 blur-3xl z-0 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <header className="mb-16 animate-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-onyx-navy">
            Collaborative Agent Simulator
          </h1>
          <p className="text-lg text-onyx-dark/70 max-w-2xl font-sans">
            Orchestrating multi-agent problem solving with AutoGen. Watch as Coder, Reviewer, and Executor collaborate to fulfill your prompt.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Control Panel */}
          <div className="md:col-span-1 space-y-6 animate-in">
            <div className="glass-panel p-6 transform perspective-1000">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Play className="w-5 h-5" /> Simulation Controls
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 opacity-80">Initial Prompt</label>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full h-32 p-3 bg-white/50 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-onyx-teal resize-none font-sans text-sm"
                  />
                </div>
                
                <button
                  onClick={handleSimulate}
                  disabled={loading}
                  className="w-full py-3 px-4 bg-onyx-navy text-white rounded-lg font-medium hover:bg-onyx-navy/90 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Running...
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" /> Start Simulation
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Transcript / Output */}
          <div className="md:col-span-2 animate-in" style={{ transformStyle: "preserve-3d" }}>
            <div className="glass-panel p-6 h-[600px] flex flex-col">
              <h2 className="text-xl font-bold mb-4 border-b border-onyx-stone/30 pb-4">Live Transcript</h2>
              
              <div className="flex-1 overflow-y-auto pr-4 space-y-6">
                {messages.length === 0 && !loading && (
                  <div className="h-full flex items-center justify-center text-onyx-dark/40 italic">
                    Simulation output will appear here...
                  </div>
                )}
                
                {messages.map((msg, idx) => (
                  <div key={idx} className="message-enter bg-white/40 p-4 rounded-xl border border-white/50 shadow-sm">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-onyx-stone/20">
                      {getIcon(msg.name || "System")}
                      <span className="font-semibold">{msg.name || "System"}</span>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-onyx-dark/90 leading-relaxed overflow-x-auto">
                      {msg.content}
                    </pre>
                  </div>
                ))}
                
                {loading && (
                  <div className="flex items-center gap-3 text-onyx-navy animate-pulse p-4">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Agents are thinking...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
