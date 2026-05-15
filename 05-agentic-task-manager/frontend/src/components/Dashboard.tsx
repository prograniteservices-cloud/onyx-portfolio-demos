"use client";

import React, { useState, useEffect } from 'react';
import EditorialSurface from './EditorialSurface';

interface Task {
  filename: string;
  content: string;
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:8000/tasks');
      if (!response.ok) throw new Error('Failed to fetch tasks');
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Dashboard error:', error);
      setError('Failed to synchronize vault. Ensure backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <EditorialSurface className="flex flex-col h-full rounded-sm">
      <div className="px-6 py-5 border-b border-border flex justify-between items-center bg-muted/20">
        <h2 className="text-xl font-serif text-primary tracking-tight">Active Vault Registry</h2>
        <button 
          onClick={fetchTasks}
          disabled={isLoading}
          className="group flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-primary hover:text-accent transition-colors disabled:opacity-50"
        >
          <span className={`size-1.5 rounded-full ${isLoading ? 'bg-amber animate-pulse' : 'bg-accent'}`}></span>
          {isLoading ? 'Syncing...' : 'Sync Vault'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-background/50">
        {error && (
          <div className="p-4 text-xs font-mono text-amber border-l-2 border-amber bg-amber/5">
            [SYS_ERR]: {error}
          </div>
        )}
        
        {!error && tasks.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <span className="text-xs text-muted-foreground font-mono uppercase tracking-widest opacity-50">
              // Registry is empty
            </span>
          </div>
        ) : (
          <div className="grid gap-4">
            {tasks.map((task, i) => (
              <div 
                key={i} 
                className="group p-5 bg-card border border-border hover:border-accent/40 transition-all shadow-sm hover:shadow-md relative"
              >
                {/* Decorative ID tag */}
                <div className="absolute -top-2.5 right-4 bg-muted border border-border px-2 py-0.5 text-[9px] font-mono text-muted-foreground uppercase tracking-widest group-hover:text-accent group-hover:border-accent/40 transition-colors">
                  ID: {i.toString().padStart(3, '0')}
                </div>

                <div className="mb-3">
                  <h3 className="font-serif text-lg text-primary truncate">
                    {task.filename.replace('.md', '')}
                  </h3>
                </div>
                
                <p className="text-sm text-foreground/80 line-clamp-3 leading-relaxed font-sans">
                  {task.content.split('\n').find(l => l.trim() && !l.startsWith('#')) || 'No details provided in markdown file.'}
                </p>
                
                {/* Visual anchor line */}
                <div className="mt-4 w-8 h-[1px] bg-border group-hover:w-16 group-hover:bg-accent/50 transition-all duration-500"></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </EditorialSurface>
  );
}