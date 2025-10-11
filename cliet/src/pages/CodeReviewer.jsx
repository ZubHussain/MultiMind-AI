import axios from "axios";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css"; 
import { useState } from "react";
import Navbar from '../components/Navbar'

const CodeReviewer = () => {
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState("");
  const [response, setResponse] = useState("");

  const handleAsk = async () => {
    try {
      setLoading(true);
      const result = await axios.post("https://multimind-ai.onrender.com/ai/code-reviewer", { code });
      setResponse(result.data?.response || result.data || "No response received.");
    } catch (error) {
      console.error(error);
      setResponse("Error: Could not fetch review.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCode("");
    setResponse("");
  };

  return (
   <div className="p-4 bg-gray-100 min-h-screen">
    <Navbar />
  {/* Page Heading */}
  <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center mt-15">
    Code Reviewer
  </h1>

  {/* Main Content */}
  <div className="flex flex-col md:flex-row gap-4">
    {/* Code Input Section */}
    <div className="flex-1 flex flex-col bg-white rounded-lg shadow-md p-4 border border-gray-300 h-[400px]">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Your Code</h2>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Paste your code here for review..."
        className="flex-1 p-2 bg-gray-50 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 resize-none text-gray-800 placeholder-gray-400"
      />
      <div className="flex justify-between mt-3">
        <button
          onClick={handleClear}
          className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors border border-gray-300"
        >
          Clear
        </button>
        <button
          onClick={handleAsk}
          disabled={loading || !code.trim()}
          className="px-5 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Reviewing...
            </>
          ) : (
            "Get Review"
          )}
        </button>
      </div>
    </div>

    {/* Review Results Section */}
    <div className="flex-1 flex flex-col bg-white rounded-lg shadow-md p-4 border border-gray-300 h-[400px]">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Review Results</h2>
      <div className="flex-1 overflow-y-auto p-2 bg-gray-50 rounded-md">
        {loading ? (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="w-6 h-6 border-4 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-2">Reviewing your code...</span>
          </div>
        ) : response ? (
          <Markdown rehypePlugins={[rehypeHighlight]}>{response}</Markdown>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            Submit your code to see the review results
          </div>
        )}
      </div>
    </div>
  </div>
</div>

  );
};

export default CodeReviewer;
