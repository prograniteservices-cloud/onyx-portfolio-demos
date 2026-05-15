"use client";
import React from 'react';
import { Folder, FileText, Search, Settings, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Sidebar() {
  return (
    <aside className="w-72 h-full glass-panel border-r flex flex-col z-50">
      <div className="p-6 flex items-center justify-between border-b border-onyx-border/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-onyx-navy rounded flex items-center justify-center text-white font-serif font-bold text-lg">O</div>
          <h1 className="font-serif text-lg font-bold text-onyx-navy tracking-tight">Onyx OS</h1>
        </div>
        <button className="p-1.5 rounded-md hover:bg-onyx-muted transition-colors">
          <Plus size={18} className="text-onyx-stone" />
        </button>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-onyx-muted-foreground" size={14} />
          <input 
            type="text" 
            placeholder="Quick search..." 
            className="w-full bg-onyx-muted/50 border border-onyx-border/50 rounded-lg py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-onyx-teal transition-colors"
          />
        </div>

        <nav className="space-y-6">
          <div>
            <div className="text-[10px] font-bold text-onyx-muted-foreground uppercase tracking-widest mb-3 px-2">Vault</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-onyx-muted/80 cursor-pointer text-sm transition-colors group">
                <Folder size={16} className="text-onyx-amber group-hover:text-onyx-amber" />
                <span className="font-medium">Projects</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-lg hover:bg-onyx-muted/80 cursor-pointer text-sm transition-colors group">
                <FileText size={16} className="text-onyx-muted-foreground" />
                <span>Agentic Task Manager</span>
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-onyx-muted/80 cursor-pointer text-sm transition-colors group">
                <Folder size={16} className="text-onyx-amber" />
                <span className="font-medium">Archive</span>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-onyx-border/50">
        <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-onyx-muted/80 cursor-pointer text-sm transition-colors">
          <Settings size={16} className="text-onyx-muted-foreground" />
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
}
