import { useState } from "react";
import Navbar from "../components/Navbar";

function Home() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");

  const handleGenerate = () => {
    // temporary mock summary
    setSummary("This is your generated summary...");
  };

  return (
    <div className="min-h-screen bg-black text-white">
      
      <Navbar />

      <div className="p-6 max-w-3xl mx-auto">
        
        <h1 className="text-3xl font-bold mb-6">
          Generate Summary ✨
        </h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your content here..."
          className="w-full h-40 p-4 rounded-lg bg-white/10 border border-white/20 focus:outline-none"
        />

        <button
          onClick={handleGenerate}
          className="mt-4 bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Generate
        </button>

        {summary && (
          <div className="mt-6 p-4 bg-white/10 rounded-lg">
            <h2 className="font-semibold mb-2">Summary:</h2>
            <p>{summary}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Home;