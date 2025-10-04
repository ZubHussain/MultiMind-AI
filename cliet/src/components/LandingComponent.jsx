import { ArrowRight, CloudLightning, Image, FileText, Scissors, Sparkles, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import LoginModal from "./LoginModal";

const tools = [
  {
    key: "background-removal",
    title: "Background Removal",
    desc: "Remove backgrounds from photos in one click — perfect for product shots, avatars and more.",
    icon: <Image className="w-6 h-6" />
  },
  {
    key: "resume-review",
    title: "Resume Reviewer",
    desc: "AI-powered resume review and suggestions to help you land interviews faster.",
    icon: <FileText className="w-6 h-6" />
  },
  {
    key: "code-reviewer",
    title: "Code Reviewer",
    desc: "It is an AI-powered tool that automatically reviews source code, identifies mistakes, and suggests corrections.",
    icon: <Scissors className="w-6 h-6" />
  },
  {
    key: "image-gen",
    title: "AI Image Generation",
    desc: "Generate creative images from text prompts — art, mockups, and concept visuals.",
    icon: <CloudLightning className="w-6 h-6" />
  },
  {
    key: "title-generator",
    title: "Title Generator",
    desc: "Instantly generate catchy titles for articles, videos and product pages.",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    key: "article-writer",
    title: "AI Article Writer",
    desc: "Draft articles or blog posts with outlines and SEO-friendly suggestions.",
    icon: <MessageSquare className="w-6 h-6" />
  }
];

const Card = ({ title, desc, icon, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, delay }}
    className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-shadow flex flex-col gap-3"
  >
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-50 to-indigo-100 flex items-center justify-center text-indigo-600">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
    </div>
    <p className="text-xs text-gray-500 flex-1">{desc}</p>
    <div className="mt-2">
      <button
        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
        aria-label={`Open ${title}`}
      >
        Try tool <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </motion.div>
);

const LandingComponent=()=> {

  const[openModal, setOpenModal] = useState(false)
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-800">
      {/* NAV */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold">AI</div>
          <div>
            <span className="text-lg font-bold">MultiMind AI</span>
            <div className="text-xs text-gray-500 -mt-0.5">Suite of AI tools</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <a className="hover:text-gray-900" href="#features">Features</a>
          {/* <a className="hover:text-gray-900" href="#pricing">Pricing</a> */}
          {/* <a className="hover:text-gray-900" href="#docs">Docs</a> */}
          <button className="cursor-pointer ml-4 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow hover:opacity-95" onClick={()=>setOpenModal(true)}>
            Sign in
          </button>
        </nav>
      </header>

      {/* HERO */}
      <main className="max-w-6xl mx-auto px-6">
        <section className="grid md:grid-cols-2 gap-10 items-center py-10">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="inline-block text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full font-semibold">All-in-one AI tools</p>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
              Build faster with <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-sky-400">AI-first tools</span> for creators & teams
            </h1>
            <p className="text-gray-600 max-w-lg">
              Background removal, resume review, object removal, image generation, title & article writing — a single dashboard to power your creative workflows.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a href="#features" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium shadow hover:opacity-95" >
                Get started
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#demo" className="inline-flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-lg text-sm text-gray-700 hover:shadow">
                Live demo
              </a>
            </div>

            <div className="flex gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2"><span className="font-semibold text-gray-800">99.9%</span> uptime</div>
              <div className="flex items-center gap-2"><span className="font-semibold text-gray-800"> 50k</span> images processed</div>
            </div>
          </motion.div>

          {/* Right hero preview */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-semibold text-gray-700">Background Removal</div>
                <div className="text-xs text-gray-400">Demo</div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-1">
                  <div className="bg-gray-50 border border-dashed border-gray-200 rounded-lg p-2 flex items-center justify-center h-28">
                    <Image className="w-8 h-8 text-gray-300" />
                  </div>
                  <div className="text-xs text-gray-500 mt-2">Upload</div>
                </div>

                <div className="col-span-1">
                  <div className="bg-gray-50 border border-gray-100 rounded-lg p-2 flex items-center justify-center h-28">
                    <Image className="w-8 h-8 text-gray-300" />
                  </div>
                  <div className="text-xs text-gray-500 mt-2">Processed</div>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <button className="flex-1 bg-gradient-to-r from-rose-400 to-pink-500 text-white py-2 rounded-lg text-sm font-medium" onClick={()=>setOpenModal(true)}>Try now</button>
                <button className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600">Upload</button>
              </div>
            </div>

            {/* decorative circles (like your sample designs) */}
            <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-gradient-to-tr from-sky-100 to-indigo-50 opacity-60 blur-sm" />
          </motion.div>
        </section>

        {/* FEATURES */}
        <section id="features" className="py-10">
          <h2 className="text-xl font-bold mb-6">Tools</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 cursor-pointer" onClick={()=>setOpenModal(true)}>
            {tools.map((t, i) => (
              <Card key={t.key} title={t.title} desc={t.desc} icon={t.icon} delay={i * 0.08} />
            ))}
          </div>
        </section>

        {/* Small CTA strip */}
        <section className="my-12 bg-indigo-600 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Ready to speed up your creative workflow?</h3>
            <p className="text-sm text-indigo-100/90">Start with a free trial — no credit card required.</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white text-indigo-700 px-4 py-2 rounded-lg font-medium cursor-pointer" onClick={()=>setOpenModal(true)}>Create account</button>
            <button className="border border-white/30 px-4 py-2 rounded-lg text-white cursor-pointer">Contact sales</button>
          </div>
        </section>

        {/* footer */}
        <footer className="py-10 text-sm text-gray-500">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>© {new Date().getFullYear()} MultiMind AI — Built with ❤️</div>
            <div className="flex gap-4">
              <a className="hover:text-gray-900" href="#privacy">Privacy</a>
              <a className="hover:text-gray-900" href="#terms">Terms</a>
              <a className="hover:text-gray-900" href="#contact">Contact</a>
            </div>
          </div>
        </footer>
      </main>
      <LoginModal openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
}
export default LandingComponent;