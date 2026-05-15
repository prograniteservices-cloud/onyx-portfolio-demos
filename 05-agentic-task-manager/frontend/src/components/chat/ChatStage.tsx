"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import MessageBubble from './MessageBubble';

const MOCK_DATA = [
  { role: 'ai' as const, content: 'Turning raw operations into crystalline intelligence. How can I assist with your task manager today?' },
  { role: 'user' as const, content: 'Show me the project status and active tasks.' }
];

export default function ChatStage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.to(".message-item", {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out"
      });
    }
  }, []);

  return (
    <div ref={containerRef} className="flex-1 overflow-y-auto pt-20 pb-40 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        {MOCK_DATA.map((msg, i) => (
          <MessageBubble key={i} {...msg} />
        ))}
      </div>
    </div>
  );
}
