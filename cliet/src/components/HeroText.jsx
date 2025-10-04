import React from "react";
import { motion } from "framer-motion";

const HeroText = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-200 text-center px-4">
      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold leading-tight"
      >
        <span className="text-black">Drive innovation with </span>
        <span className="bg-gradient-to-r from-green-600 to-emerald-400 bg-clip-text text-transparent">
          AI excellence
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-6 text-gray-700 text-sm md:text-lg max-w-2xl"
      >
        Transform your workflow with cutting-edge AI technology designed to boost
        creativity, accuracy, and performance.
      </motion.p>
    </div>
  );
};

export default HeroText;
