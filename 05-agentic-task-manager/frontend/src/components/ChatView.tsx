"use client";

import React, { useState, useEffect, useRef } from 'react';
import EditorialSurface from './EditorialSurface';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function ChatView() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'Systems initialized. Operations log ready for input.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [threadId] = useState(() => Math.random().toString(36).substring(7));
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage, timestamp: time }]);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, thread_id: threadId }),
      });

      if (!response.ok) throw new Error('Network response was not ok');

      const data = await response.json();
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply, timestamp: replyTime }]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages(prev => [...prev, { role: 'assistant', content: 'Connection failed. Verify backend status on port 8000.', timestamp: errorTime }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <EditorialSurface withBrassRule={true} className="flex flex-col h-full rounded-sm">
      <div className="px-6 py-5 border-b border-border bg-muted/40 flex justify-between items-end">
        <div>
          <h2 className="text-xl font-serif text-primary tracking-tight">Systems OS Console</h2>
          <p className="text-xs font-mono text-muted-foreground mt-1 uppercase tracking-widest">Session: {threadId}</p>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth"
      >
        {messages.map((msg, i) => (
          <div key={i} className="flex flex-col gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center gap-3">
              <span className={`text-xs font-mono uppercase tracking-widest ${msg.role === 'user' ? 'text-accent' : 'text-primary'}`}>
                {msg.role === 'user' ? 'User' : 'System'}
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">{msg.timestamp}</span>
            </div>
            <div className={`text-sm leading-relaxed border-l-2 pl-4 py-0.5 ${msg.role === 'user' ? 'border-accent/40 text-foreground' : 'border-primary/40 text-primary'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex flex-col gap-1.5 animate-pulse">
             <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-widest text-primary">System</span>
            </div>
            <div className="text-sm leading-relaxed border-l-2 border-primary/20 pl-4 py-0.5 text-muted-foreground">
              Processing command...
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 bg-muted/20 border-t border-border relative">
        <div className="flex items-center gap-3">
          <span className="text-accent font-mono text-sm pl-2">&gt;&nbsp;</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter command..."
            className="flex-1 bg-transparent border-none px-0 py-3 text-sm font-mono focus:outline-none focus:ring-0 placeholder:text-muted-foreground/50 transition-all"
            disabled={isLoading}
            autoFocus
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-primary text-primary-foreground px-5 py-2 text-xs font-mono uppercase tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Execute
          </button>
        </div>
      </form>
    </EditorialSurface>
  );
}
