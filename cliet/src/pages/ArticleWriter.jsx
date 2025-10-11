import React, { useState } from "react";
import { FileText, Type, Settings, Wand2,XCircle  } from "lucide-react";
import Navbar from "../components/Navbar";
import axios from 'axios'
import { getUser } from "../assets/localStorage";

const ArticleWriter = () => {
  const [topic, setTopic] = useState("");
  const [length, setLength] = useState("short");
  const [article, setArticle] = useState("");
  const [loading, setLoading] = useState(false);

  const lengthToWords = {
    short: 600,
    medium: 1000,
    long: 1500,
  };

  const handleGenerate = async() => {

    const token = getUser()
      if (!topic) {
      return alert("Please enter a topic!"); 
    }
    setLoading(true);
    setArticle("");

    try {
      const response = await axios.post("https://multimind-ai.onrender.com/ai/article-writer",
         {
        prompt: topic,
        wordCount: lengthToWords[length],
      },{
    headers: {
      Authorization: `Bearer ${token}`,
    },
    }
    );
      setArticle(response.data.article);
       } catch (error) {
      console.error("Error generating article:", error);
      setArticle("⚠️ Failed to generate article. Try again.");
    } finally {
      setLoading(false);
    }
  };

   const handleClear = () => {
    setArticle("");
    setTopic("");
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 items-center justify-center p-15">
      {/* Navbar fixed at top */}
      <Navbar />

      <div className="flex items-center justify-center px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
          
          {/* Left Panel - Article Configuration */}
          <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-4">
              <Settings className="w-5 h-5 text-blue-500" /> Article Config
            </h2>

            {/* Topic Input */}
            <div className="mb-5">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                <Type className="w-4 h-4 text-indigo-500" /> Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. The Future of AI"
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            {/* Length Selection */}
            <label className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-3">
              <FileText className="w-4 h-4 text-green-500" /> Length
            </label>
            <div className="flex flex-wrap gap-2 mb-5">
              {[
                { key: "short", label: "Short (500–800)" },
                { key: "medium", label: "Medium (800–1200)" },
                { key: "long", label: "Long (1200+)" },
              ].map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setLength(opt.key)}
                  className={`px-3 py-1 text-sm rounded-full border transition ${
                    length === opt.key
                      ? "bg-blue-500 text-white shadow"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2.5 rounded-lg text-sm font-medium shadow-md hover:opacity-90 transition"
            >
               <Wand2 className="w-4 h-4" /> {loading ? "Generating..." : "Generate"}
            </button>
          </div>

            {/* Right Panel */}
        <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 flex flex-col">
          <div className="flex justify-between items-center mb-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-700">
              <FileText className="w-5 h-5 text-purple-500" /> Generated Article
            </h2>
            {article && (
              <button
                onClick={handleClear}
                className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700"
              >
                <XCircle className="w-4 h-4" /> Clear
              </button>
            )}
          </div>

          <div className="border rounded-lg p-3 min-h-[200px] text-gray-700 text-sm font-medium bg-gray-50 flex-1 flex items-center justify-center">
            {loading ? (
              <div className="flex items-center text-gray-500">
                <div className="w-6 h-6 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-2">Generating your article...</span>
              </div>
            ) : article ? (
              <div className="whitespace-pre-line">{article}</div>
            ) : (
              <div className="text-gray-400">Enter a topic & choose length to generate an article.</div>
            )}
          </div>
        </div>

        </div>
      </div>
    </div>
  );
};

export default ArticleWriter;
