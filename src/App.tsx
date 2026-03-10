import { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-gray-200">
      <header className="fixed top-0 left-0 right-0 h-16 border-b border-gray-100 flex items-center justify-between px-6 bg-white/80 backdrop-blur-sm z-10">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <h1 className="text-xl font-medium tracking-tight">Noetic Swarm</h1>
        </div>
        <nav className="flex space-x-6 text-sm font-medium text-gray-500">
          <a href="#" className="hover:text-black transition-colors">Swarm Graph</a>
          <a href="#" className="hover:text-black transition-colors">Pipeline</a>
          <a href="#" className="hover:text-black transition-colors">Settings</a>
        </nav>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto">
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight">How can I help you today?</h2>
            <p className="text-gray-500 leading-relaxed">
              Define your goal, and the Noetic Swarm will recursively decompose it into actionable tasks.
            </p>
          </section>

          <div className="relative group">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter your complex prompt here..."
              className="w-full min-h-[160px] p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all resize-none text-lg"
            />
            <div className="absolute bottom-4 right-4 flex items-center space-x-2">
              <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors shadow-sm">
                Initiate Swarm
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
              <h3 className="font-medium mb-1 group-hover:text-black">Code Gen</h3>
              <p className="text-xs text-gray-400">Recursive code synthesis</p>
            </div>
            <div className="p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
              <h3 className="font-medium mb-1 group-hover:text-black">Document Analysis</h3>
              <p className="text-xs text-gray-400">30k+ token summarization</p>
            </div>
            <div className="p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
              <h3 className="font-medium mb-1 group-hover:text-black">Strategy Planning</h3>
              <p className="text-xs text-gray-400">Multi-turn agent logic</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-sm border-t border-gray-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between text-xs text-gray-400">
          <div className="flex space-x-4">
            <span>Throughput: 16.5k t/s</span>
            <span>Latency: 0.8s</span>
          </div>
          <div className="flex space-x-4">
            <span>Orchestrator: GLM-5</span>
            <span>Workers: Chatjimmy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
