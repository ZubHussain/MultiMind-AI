import React, { useState } from "react";
import { Upload, Image, Scissors, Trash2 } from "lucide-react";
import Navbar from "../components/Navbar";
import axios from "axios";

const BackgroundRemoval = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageFile, setSelectedImageFile] = useState(null);
  const [processedImage, setProcessedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImageFile(file);
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  const handleRemoveBackground = async () => {
    if (!selectedImageFile) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("image", selectedImageFile);

    try {
      const { data } = await axios.post(
        "https://multimind-ai.onrender.com/ai/background-removal",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (data.success) {
        setProcessedImage(data.url);
      } else {
        alert("Background removal failed");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setSelectedImageFile(null);
    setProcessedImage(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-20 px-4">
      <Navbar />
      <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Scissors className="w-6 h-6 text-orange-500" />
        Background Removal
      </h1>

      <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
        {/* Upload Card */}
        <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Upload Image</h2>
          <label className="w-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg cursor-pointer p-4 hover:border-orange-400 transition">
            <Upload className="w-7 h-7 text-gray-400 mb-2" />
            <span className="text-sm text-gray-500">
              {selectedImage ? "Change Image" : "Choose File"}
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Preview"
              className="mt-3 rounded-lg shadow-md w-60 object-cover"
            />
          )}
          <div className="mt-4 flex gap-3 w-full">
            <button
              onClick={handleRemoveBackground}
              className="flex-1 bg-gradient-to-r from-orange-400 to-red-500 text-white py-1.5 px-4 rounded-lg text-sm font-medium hover:opacity-90 transition"
              disabled={loading}
            >
              {loading ? "Processing..." : "Remove Background"}
            </button>
            <button
              onClick={handleClear}
              className="flex-1 bg-gray-300 text-gray-700 py-1.5 px-4 rounded-lg text-sm font-medium hover:bg-gray-400 transition flex items-center justify-center gap-1"
            >
              <Trash2 className="w-4 h-4" /> Clear
            </button>
          </div>
        </div>

        {/* Processed Image Card */}
        <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center justify-center border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Processed Image</h2>
          {processedImage ? (
            <img
              src={processedImage}
              alt="Processed"
              className="rounded-lg shadow-md max-w-full max-h-[600px] object-contain"
            />
          ) : (
            <div className="flex flex-col items-center text-gray-400">
              <Image className="w-12 h-12 mb-2" />
              <p className="text-xs text-center">
                Upload an image and click <br />
                <span className="font-medium text-gray-600">"Remove Background"</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BackgroundRemoval;
