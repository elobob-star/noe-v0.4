import { useState } from "react";
import "./App.css";
import SwarmGraph from "./SwarmGraph";

function App() {
  const [query, setQuery] = useState("");
  const [isSwarming, setIsSwarming] = useState(false);
  const [result, setResult] = useState("");

  const initiateSwarm = async () => {
    setIsSwarming(true);
    setResult("");
    try {
      const response = await fetch("http://localhost:8080/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query })
      });
      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      console.error("Swarm failed:", error);
      setResult("Error: Could not connect to the Noetic Orchestrator.");
    } finally {
      // We keep isSwarming true so the graph stays visible
    }
  };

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
              <button 
                onClick={initiateSwarm}
                disabled={!query || isSwarming}
                className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors shadow-sm disabled:opacity-50"
              >
                {isSwarming ? "Swarming..." : "Initiate Swarm"}
              </button>
            </div>
          </div>

          {isSwarming && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400">Live Swarm Visualization</h3>
              <SwarmGraph />
              {result && (
                <div className="p-6 bg-gray-50 border border-gray-100 rounded-2xl space-y-4">
                  <h4 className="font-medium text-sm text-gray-500">Final Synthesis</h4>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800">
                    {result}
                  </div>
                </div>
              )}
            </div>
          )}

          {!isSwarming && (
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
          )}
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
