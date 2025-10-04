import { useNavigate } from "react-router-dom";
import { PenTool, Hash, Image, Scissors, Box, FileText } from "lucide-react";

const tools = [
  {
    title: "AI Article Writer",
    description:
      "Generate high-quality, engaging articles on any topic with our AI writing technology.",
    icon: <PenTool className="w-8 h-8 text-cyan-600" />,
    path: "/ai/article-writer",
  },
  {
    title: "Blog Title Generator",
    description:
      "Find the perfect, catchy title for your blog posts with our AI-powered generator.",
    icon: <Hash className="w-8 h-8 text-pink-600" />,
    path: "/ai/blog-title-generator",
  },
  {
    title: "AI Image Generation",
    description:
      "Create stunning visuals with our AI image generation tool. Experience the power of AI.",
    icon: <Image className="w-8 h-8 text-green-600" />,
    path: "/ai/image-generation",
  },
  {
    title: "Background Removal",
    description:
      "Effortlessly remove backgrounds from your images with our AI-driven tool.",
    icon: <Scissors className="w-8 h-8 text-red-600" />,
    path: "/ai/background-removal",
  },
  {
    title: "Code Reviewer",
    description:
      "It is an AI-powered tool that automatically reviews source code, identifies mistakes, and suggests corrections.",
    icon: <Box className="w-8 h-8 text-blue-600" />,
    path: "/ai/code-reviewer",
  },
  {
    title: "Resume Reviewer",
    description:
      "Get your resume reviewed by AI to improve your chances of landing your dream job.",
    icon: <FileText className="w-8 h-8 text-teal-600" />,
    path: "/ai/resume-reviewer",
  },
];

const AiTools = () => {
  const navigate = useNavigate();

  return (
    <div className="py-16 px-6 bg-white">
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">Powerful AI Tools</h2>
        <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
          Everything you need to create, enhance, and optimize your content with
          cutting-edge AI technology.
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {tools.map((tool, index) => (
          <div
            key={index}
            onClick={() => navigate(tool.path)}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
          >
            <div className="mb-4">{tool.icon}</div>
            <h3 className="text-lg font-semibold text-gray-800">
              {tool.title}
            </h3>
            <p className="mt-2 text-gray-600 text-sm">{tool.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AiTools;
