"use client";
import React from 'react';
import { Send, Zap, Paperclip } from 'lucide-react';

const SUGGESTIONS = ["Summarize Vault", "Audit System", "Generate Plan"];

export default function ChatInput() {
  return (
    <div className="fixed bottom-8 left-72 right-0 px-8 pointer-events-none">
      <div className="max-w-3xl mx-auto pointer-events-auto">
        <div className="flex gap-2 mb-3 justify-center">
          {SUGGESTIONS.map((s) => (
            <button key={s} className="px-3 py-1.5 glass-card rounded-full text-[10px] font-bold text-onyx-teal uppercase tracking-wider hover:bg-onyx-teal hover:text-white transition-all">
              {s}
            </button>
          ))}
        </div>
        
        <div className="relative glass-panel rounded-3xl p-2 shadow-2xl border-onyx-border/80">
          <div className="flex items-end gap-2 px-4 py-2">
            <button className="p-2 rounded-full hover:bg-onyx-muted transition-colors">
              <Paperclip size={20} className="text-onyx-muted-foreground" />
            </button>
            <textarea 
              rows={1}
              placeholder="Compose a command..."
              className="flex-1 bg-transparent border-none outline-none py-2 text-onyx-stone placeholder:text-onyx-muted-foreground resize-none max-h-48"
            />
            <div className="flex items-center gap-1">
              <button className="p-2 rounded-full hover:bg-onyx-muted transition-colors">
                <Zap size={20} className="text-onyx-amber" />
              </button>
              <button className="p-2.5 rounded-2xl bg-onyx-navy text-white hover:bg-onyx-navy/90 transition-all shadow-lg hover:scale-105 active:scale-95">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
