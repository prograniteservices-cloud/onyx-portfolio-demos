import Sidebar from '@/components/layout/Sidebar';
import ChatStage from '@/components/chat/ChatStage';
import ChatInput from '@/components/chat/ChatInput';

export default function Home() {
  return (
    <main className="flex h-screen w-full bg-onyx-paper overflow-hidden relative">
      {/* Background Mesh/Visual Detail - Antigravity touch */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_50%_-20%,#0f7b75,transparent_50%)]" />
      
      <Sidebar />
      
      <div className="flex-1 flex flex-col relative h-full">
        {/* Subtle horizontal brass rule line typical of the Onyx brand */}
        <div className="absolute top-16 left-0 right-0 h-px bg-onyx-amber/20 z-10" />
        
        <ChatStage />
        <ChatInput />
      </div>
    </main>
  );
}
