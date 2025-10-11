import React, { useState } from "react";
import axios from "axios";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import { Type, Tags, Wand2, FileText, XCircle } from "lucide-react"; // ✅ Import XCircle
import Navbar from "../components/Navbar";

const BlogTitleGenerator = () => {
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("General");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic) {
      return alert("Please enter a topic!");
    }

    setLoading(true);
    setTitle("");

    try {
      const response = await axios.post("https://multimind-ai.onrender.com/ai/title-generator", {
        prompt: topic,
        category,
      });

      setTitle(response.data.title);
    } catch (error) {
      console.error("Error generating title:", error);
      setTitle("⚠️ Failed to generate title. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setTitle("");
    setTopic("");
    setCategory("General");
  };

  const categories = [
    "General",
    "Technology",
    "Business",
    "Health",
    "Lifestyle",
    "Education",
    "Travel",
    "Food",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex justify-center px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          {/* Left Panel */}
          <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-4">
              <Tags className="w-5 h-5 text-blue-500" /> Title Config
            </h2>

            {/* Topic Input */}
            <div className="mb-5">
              <label className="flex items-center gap-2 text-gray-600 text-sm font-medium mb-2">
                <Type className="w-4 h-4 text-indigo-500" /> Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Future of AI"
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            {/* Category Selection */}
            <label className="flex items-center gap-2 text-gray-600 text-sm font-medium mb-3">
              <Tags className="w-4 h-4 text-green-500" /> Category
            </label>
            <div className="flex flex-wrap gap-2 mb-5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1 text-sm rounded-full border transition ${
                    category === cat
                      ? "bg-blue-500 text-white shadow"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 rounded-lg text-sm font-medium shadow hover:opacity-90 transition disabled:opacity-50"
            >
              <Wand2 className="w-4 h-4" /> {loading ? "Generating..." : "Generate"}
            </button>
          </div>

          {/* Right Panel */}
          <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
            <div className="flex justify-between items-center mb-3">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-700">
                <FileText className="w-5 h-5 text-purple-500" /> Generated Title
              </h2>
              {title && (
                <button
                  onClick={handleClear}
                  className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700"
                >
                  <XCircle className="w-4 h-4" /> Clear
                </button>
              )}
            </div>

            <div className="border rounded-lg p-3 min-h-[150px] bg-gray-50 text-base font-medium">
              {loading ? (
                "✨ Generating title..."
              ) : title ? (
                <Markdown rehypePlugins={[rehypeHighlight]}>{title}</Markdown>
              ) : (
                <p className="text-gray-400 text-center">
                  Enter a topic & choose a category to generate a title.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogTitleGenerator;
