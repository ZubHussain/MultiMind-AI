import React, { useState } from "react";
import { Upload, FileText, Sparkles } from "lucide-react";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css"; 
import Navbar from "../components/Navbar";
import axios from "axios";

const ResumeReviewer = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setAnalysis(null); // reset previous results
  };

  const handleReview = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await axios.post(
        "https://multimind-ai.onrender.com/ai/resume-reviewer",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setAnalysis(response.data);
    } catch (err) {
      console.error("Error reviewing resume:", err);
      setAnalysis({ error: "Failed to review resume. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-20 px-4">
      <Navbar />

      <h1 className="text-3xl font-bold text-gray-800 mb-10 flex items-center gap-3">
        <Sparkles className="w-7 h-7 text-green-500" />
        Resume Reviewer
      </h1>

      <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
        {/* Resume Upload Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col">
          <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <FileText className="w-6 h-6 text-green-500" />
            Resume Review
          </h2>

          <label className="flex flex-col items-center justify-center flex-1 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer p-6 hover:border-green-400 transition">
            <Upload className="w-10 h-10 text-gray-400 mb-3" />
            <span className="text-sm text-gray-500">
              {selectedFile ? selectedFile.name : "Choose PDF Resume"}
            </span>
            <input
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          <button
            className="mt-5 w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2.5 px-4 rounded-xl text-sm font-medium shadow hover:opacity-90 transition flex items-center justify-center gap-2"
            onClick={handleReview}
            disabled={loading}
          >
            {loading ? "Reviewing..." : "Review Resume"}
          </button>
          <p className="mt-2 text-xs text-gray-400 text-center">
            Supports PDF format only
          </p>
        </div>

        {/* Analysis Results Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col justify-start items-start min-h-[300px] overflow-y-auto">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Analysis Results
          </h2>

          {loading && (
            <p className="text-gray-500 text-sm">Processing resume...</p>
          )}

          {!loading && analysis && analysis.error && (
            <p className="text-red-500 text-sm">{analysis.error}</p>
          )}

          {!loading && analysis && !analysis.error && (
            <div className="prose prose-sm max-w-none text-gray-700">
              <h3 className="text-lg font-bold text-green-600">📄 Resume Text</h3>
              <Markdown rehypePlugins={[rehypeHighlight]}>
                {`\`\`\`text\n${analysis.resumeText}\n\`\`\``}
              </Markdown>

              <h3 className="text-lg font-bold text-blue-600 mt-6">🤖 AI Review</h3>
              <Markdown rehypePlugins={[rehypeHighlight]}>
                {analysis.review}
              </Markdown>
            </div>
          )}

          {!loading && !analysis && (
            <div className="flex flex-col items-center text-gray-400 mt-10">
              <FileText className="w-14 h-14 mb-3" />
              <p className="text-sm text-center">
                Upload a resume and click <br />
                <span className="font-medium text-gray-700">
                  "Review Resume"
                </span>{" "}
                to get started
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeReviewer;
