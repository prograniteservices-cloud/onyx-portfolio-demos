import { useState } from 'react';

export default function Home() {
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string, score?: number}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userMessage })
      });
      
      const data = await res.json();
      
      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: data.answer,
        score: data.score 
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: "Sorry, I encountered an error." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-[80vh]">
        <div className="bg-blue-600 p-4 text-white text-center font-bold text-xl">
          Customer Support Chatbot (RAG)
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
          {messages.length === 0 && (
            <div className="text-gray-400 text-center mt-10">Ask a question about our refund policy, shipping, or FAQs.</div>
          )}
          {messages.map((msg, idx) => (
            <div key={idx} className={`max-w-[80%] p-3 rounded-lg ${msg.role === 'user' ? 'bg-blue-100 text-blue-900 self-end' : 'bg-gray-100 text-gray-800 self-start'}`}>
              <p>{msg.text}</p>
              {msg.score !== undefined && (
                <div className="mt-2 text-xs text-gray-500 font-mono">
                  Groundedness Score: {msg.score}/5
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="bg-gray-100 text-gray-800 self-start max-w-[80%] p-3 rounded-lg animate-pulse">
              Thinking...
            </div>
          )}
        </div>

        <form onSubmit={sendMessage} className="p-4 border-t flex gap-2">
          <input
            type="text"
            className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button 
            type="submit" 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            disabled={loading || !input.trim()}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
