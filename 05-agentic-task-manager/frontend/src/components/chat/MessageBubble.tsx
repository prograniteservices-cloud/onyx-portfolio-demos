"use client";
import React from 'react';
import { cn } from '@/lib/utils';

interface MessageBubbleProps {
  role: 'user' | 'ai';
  content: string;
}

export default function MessageBubble({ role, content }: MessageBubbleProps) {
  return (
    <div className={cn(
      "flex w-full message-item opacity-0 translate-y-4",
      role === 'user' ? 'justify-end' : 'justify-start'
    )}>
      <div className={cn(
        "max-w-2xl rounded-2xl px-6 py-4",
        role === 'user' 
          ? 'bg-onyx-navy text-white shadow-lg' 
          : 'bg-onyx-card glass-card text-onyx-stone'
      )}>
        {role === 'ai' && (
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-onyx-teal animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-onyx-teal">Onyx Synthesis</span>
          </div>
        )}
        <p className="text-base leading-relaxed selection:bg-onyx-teal/30">{content}</p>
      </div>
    </div>
  );
}
