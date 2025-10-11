import React, { useState } from "react";
import { Image, Sparkles, UploadCloud, XCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import axios from "axios";

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Realistic");
  const [isPublic, setIsPublic] = useState(false);
  const [generatedImg, setGeneratedImg] = useState(null);
  const [loading, setLoading] = useState(false);

  const styles = [
    "Realistic",
    "Ghibli style",
    "Anime style",
    "Cartoon style",
    "Fantasy style",
    "3D style",
    "Portrait style",
  ];

  const handleGenerate = async () => {
    if (!prompt) return alert("Please enter a prompt");
    setLoading(true);
    try {
      const res = await axios.post("https://multimind-ai.onrender.com/ai/image-generator", {
        prompt,
        style,
      });
      setGeneratedImg(res.data.image);
    } catch (err) {
      console.error("Error generating image:", err);
      alert("Failed to generate image. Try again!");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setPrompt("");
    setGeneratedImg(null);
    setStyle("Realistic");
    setIsPublic(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 items-center justify-center p-4">
      <Navbar />
      <div className="flex items-center justify-center px-4 py-30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-5xl">
          {/* Left Panel */}
          <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
            <h2 className="flex items-center gap-2 text-base font-semibold text-gray-700 mb-3">
              <Sparkles className="w-4 h-4 text-green-500" /> AI Image Generator
            </h2>

            {/* Description Input */}
            <label className="text-xs font-medium text-gray-600">
              Describe Your Image
            </label>
            <textarea
              rows="3"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to see..."
              className="w-full p-2 mt-1 text-sm border rounded-md focus:ring-2 focus:ring-green-400 outline-none"
            />

            {/* Style Selection */}
            <div className="mt-4">
              <label className="text-xs font-medium text-gray-600 mb-1 block">
                Style
              </label>
              <div className="flex flex-wrap gap-1.5">
                {styles.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={`px-3 py-1 text-xs rounded-full border transition ${
                      style === s
                        ? "bg-green-500 text-white shadow"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Public Toggle */}
            <div className="flex items-center gap-2 mt-4">
              <input
                type="checkbox"
                id="publicToggle"
                checked={isPublic}
                onChange={() => setIsPublic(!isPublic)}
                className="w-3.5 h-3.5 accent-green-500"
              />
              <label
                htmlFor="publicToggle"
                className="text-xs text-gray-600 cursor-pointer"
              >
                Make this image Public
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleGenerate}
                disabled={loading}
                className={`w-full cursor-pointer flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium shadow transition ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:opacity-90"
                }`}
              >
                {loading ? (
                  "Generating..."
                ) : (
                  <>
                    <UploadCloud className="w-4 h-4" /> Generate Image
                  </>
                )}
              </button>

              <button
                onClick={handleClear}
                className="flex cursor-pointer items-center justify-center gap-1 px-3 py-2 bg-red-500 text-white rounded-md text-sm font-medium shadow hover:bg-red-600 transition"
              >
                <XCircle className="w-4 h-4" /> Clear
              </button>
            </div>
          </div>

          {/* Right Panel */}
          <div className="bg-white p-5 rounded-lg shadow border border-gray-200 flex flex-col items-center justify-center">
            <h2 className="flex items-center gap-2 text-base font-semibold text-gray-700 mb-3">
              <Image className="w-4 h-4 text-blue-500" /> Generated Image
            </h2>
            {loading ? (
              <p className="text-gray-500 text-xs">Generating image...</p>
            ) : generatedImg ? (
              <img
                src={generatedImg}
                alt="Generated"
                className="rounded-md border shadow-sm max-w-full"
              />
            ) : (
              <p className="text-gray-500 text-xs text-center">
                Enter a prompt and click{" "}
                <span className="font-semibold">Generate Image</span> to get started.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
