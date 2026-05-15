"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "blocked" | "unfaithful_fallback">("idle");
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [uploadMessage, setUploadMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setStatus("loading");
    setResponse(null);

    try {
      const res = await fetch("http://localhost:8000/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await res.json();
      setResponse(data.answer);
      setStatus(data.status);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setResponse("A connection error occurred. Please ensure the backend is running.");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    setUploadStatus("uploading");
    setUploadMessage("Ingesting document and updating AI knowledge base...");

    try {
      const res = await fetch("http://localhost:8000/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");
      
      const data = await res.json();
      setUploadStatus("success");
      setUploadMessage(data.message || `Successfully learned from ${file.name}`);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setUploadStatus("idle");
        setUploadMessage("");
      }, 5000);
    } catch (err) {
      console.error(err);
      setUploadStatus("error");
      setUploadMessage("Failed to upload document. Please ensure the backend is running.");
    }
    
    // Reset file input
    e.target.value = "";
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-border py-4">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/onyx-logo.svg"
              alt="Onyx AI Studio Logo"
              width={24}
              height={24}
              className="text-primary"
            />
            <span className="font-serif font-bold text-lg text-primary tracking-tight">Onyx AI Studio</span>
          </div>
          <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
            System: QA-06 Verified
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 md:py-20 flex flex-col gap-12">
        
        {/* Hero Section */}
        <section className="flex flex-col gap-4 max-w-2xl">
          <h1 className="font-serif text-4xl md:text-5xl text-primary leading-tight">
            Hallucination-Resistant Enterprise Q&A
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our systems transform messy inputs into verified operational knowledge. 
            Ask a question below to query the policy database with strict factual enforcement.
          </p>
          <div className="h-px w-24 bg-amber mt-4"></div>
        </section>

        {/* Knowledge Base Upload */}
        <section className="glass-panel p-6 rounded-sm border border-border flex items-center justify-between flex-wrap gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-serif font-bold text-primary">Train the AI Knowledge Base</h2>
            <p className="text-sm text-muted-foreground">Upload a PDF or text file to update the policy and facts the AI knows.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <label className={`cursor-pointer px-6 py-2 glass-button text-primary font-medium rounded-sm ${uploadStatus === "uploading" ? "opacity-50 pointer-events-none" : ""}`}>
              {uploadStatus === "uploading" ? "Ingesting..." : "Upload Document"}
              <input type="file" className="hidden" accept=".txt,.pdf,.md,.csv" onChange={handleFileUpload} disabled={uploadStatus === "uploading"} />
            </label>
          </div>

          {uploadMessage && (
            <div className={`w-full text-sm font-mono mt-2 p-3 rounded-sm ${
              uploadStatus === "success" ? "bg-accent/10 text-accent" :
              uploadStatus === "error" ? "bg-red-50 text-red-600" :
              "bg-muted text-muted-foreground animate-pulse"
            }`}>
              {uploadMessage}
            </div>
          )}
        </section>

        {/* Interface Panel */}
        <section className="glass-card p-6 md:p-10 rounded-sm">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label htmlFor="query" className="font-serif font-bold text-primary">
              Query the Database
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., How many days of vacation do I get?"
                className="flex-1 bg-card border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary rounded-sm transition-colors"
                disabled={status === "loading"}
              />
              <button
                type="submit"
                disabled={status === "loading" || !query.trim()}
                className="glass-button-primary font-medium px-8 py-3 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
              >
                {status === "loading" ? "Analyzing..." : "Submit"}
              </button>
            </div>
            <p className="text-xs text-muted-foreground font-mono">
              Protected by multi-stage LLM-as-a-judge cross-verification.
            </p>
          </form>

          {/* Response Area */}
          {status !== "idle" && (
            <div className="mt-10 pt-8 border-t border-muted">
              <h2 className="font-serif font-bold text-sm text-muted-foreground uppercase tracking-widest mb-4">
                System Output
              </h2>
              
              <div className={`p-6 rounded-sm border-l-4 bg-card ${
                status === "success" ? "border-accent text-foreground" : 
                status === "loading" ? "border-muted-foreground text-muted-foreground animate-pulse" :
                status === "unfaithful_fallback" ? "border-amber text-foreground" :
                "border-red-600 text-red-900 bg-red-50"
              }`}>
                {status === "loading" ? (
                  <span className="font-mono text-sm">Processing verification chain...</span>
                ) : (
                  <div className="flex flex-col gap-3">
                    <p className="text-lg leading-relaxed">{response}</p>
                    {status === "unfaithful_fallback" && (
                      <span className="inline-block text-xs font-mono text-amber bg-amber/10 px-2 py-1 rounded-sm w-fit mt-2">
                        FLAG: Insufficient Context / Hallucination Prevented
                      </span>
                    )}
                    {status === "blocked" && (
                      <span className="inline-block text-xs font-mono text-red-600 bg-red-100 px-2 py-1 rounded-sm w-fit mt-2">
                        FLAG: Prompt Injection Attempt Blocked
                      </span>
                    )}
                    {status === "success" && (
                      <span className="inline-block text-xs font-mono text-accent bg-accent/10 px-2 py-1 rounded-sm w-fit mt-2">
                        VERIFIED: Grounded in source documents
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-border bg-card">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-sm font-mono text-muted-foreground">Systems operational</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Onyx AI Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
