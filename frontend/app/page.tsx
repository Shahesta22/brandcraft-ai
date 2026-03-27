"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import axios from "axios";

// Using local dev API for now, would be replaced by NEXT_PUBLIC_API_URL in production
const API_URL = "http://localhost:5000/api";

export default function StartupLaunch() {
  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState("");
  const [audience, setAudience] = useState("");
  const [loadingStep, setLoadingStep] = useState(0); // 0 = not loading, 1-4 = steps
  const [result, setResult] = useState<any>(null);

  const handleLaunch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !category || !audience) return;

    setLoadingStep(1); // "Analyzing Market & Brand Identity..."
    
    // Simulate multi-step UI feeling while the powerful backend chains standard OpenAI calls
    const stepsInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < 4 ? prev + 1 : prev));
    }, 2500);

    try {
      const { data } = await axios.post(`${API_URL}/ai/startup-launch`, {
        businessName, category, audience
      });
      clearInterval(stepsInterval);
      setLoadingStep(5); // Complete
      setResult(data);
      
      // Update global CSS variables dynamically based on generated UI
      if (data.brand && data.brand.colors) {
         // HSL approximations - in a real prod we'd convert hex to HSL, 
         // but for this hackathon we'll assign it straight to background overrides.
         document.documentElement.style.setProperty('--primary-hex', data.brand.colors.primary);
         document.documentElement.style.setProperty('--accent-hex', data.brand.colors.accent);
      }
      
    } catch (err) {
      clearInterval(stepsInterval);
      setLoadingStep(0);
      alert("Failed to generate brand. Is the backend server running?");
    }
  };

  const loadingMessages = [
    "",
    "🧠 Analyzing market gaps and framing brand identity...",
    "✨ Generating primary & secondary premium color palettes...",
    "🖋️ Curating modern fonts and writing engaging taglines...",
    "📱 Drafting landing page and 3 viral social media posts..."
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {!loadingStep && !result && (
          <motion.div 
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-xl max-w-2xl w-full border border-slate-100"
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-blue-600 p-3 rounded-xl transition-transform hover:rotate-12 hover:scale-110 duration-300">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <h1 className="text-4xl font-black text-slate-800 tracking-tight font-heading">
                Brand<span className="text-blue-600">Craft</span>
              </h1>
            </div>
            
            <h2 className="text-2xl font-bold mb-2 text-slate-700">Startup Launch Mode 🚀</h2>
            <p className="text-slate-500 mb-8 font-body">Input your core business concept, and our AI pipeline will instantly generate a cohesive premium brand identity, landing page, and social media campaign.</p>

            <form onSubmit={handleLaunch} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Business Name (or concept)</label>
                <input 
                  type="text" 
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Lumina Health"
                  className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-700"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Market Category</label>
                  <input 
                    type="text" 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. SaaS, Fitness, Coffee"
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Target Audience</label>
                  <input 
                    type="text" 
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    placeholder="e.g. Gen Z, Enterprise"
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-700"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-slate-900 hover:bg-blue-600 text-white font-bold py-5 px-6 rounded-xl flex items-center justify-center space-x-2 transition-all mt-4"
              >
                <span>Launch My Startup</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}

        {loadingStep > 0 && loadingStep < 5 && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center space-y-6 max-w-md"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="bg-blue-50 p-6 rounded-full"
            >
              <Sparkles className="w-12 h-12 text-blue-600" />
            </motion.div>
            <h2 className="text-3xl font-bold text-slate-800">Architecting your brand...</h2>
            
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <motion.div 
                className="bg-blue-600 h-full rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${(loadingStep / 4) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            
            <p className="text-slate-500 font-medium h-6">
               <AnimatePresence mode="wait">
                 <motion.span
                   key={loadingStep}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                 >
                   {loadingMessages[loadingStep]}
                 </motion.span>
               </AnimatePresence>
            </p>
          </motion.div>
        )}

        {result && (
           <motion.div
             key="result"
             initial={{ opacity: 0, y: 50 }}
             animate={{ opacity: 1, y: 0 }}
             className="w-full max-w-6xl p-6 grid grid-cols-1 lg:grid-cols-3 gap-8"
           >
              {/* BRAND SCORE DASHBOARD */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col items-center text-center relative overflow-hidden">
                  <div className="absolute top-0 w-full h-2" style={{ backgroundColor: 'var(--primary-hex, #2563eb)' }}></div>
                  <h3 className="text-lg font-bold text-slate-500 mb-1">Brand Score</h3>
                  <div className="text-6xl font-black mb-4" style={{ color: 'var(--primary-hex, #2563eb)' }}>
                    {result.brand.score?.total || 98}
                  </div>
                  <div className="flex w-full justify-between text-sm text-slate-500 px-4">
                    <span>Consistency: {result.brand.score?.consistency || 95}</span>
                    <span>Clarity: {result.brand.score?.clarity || 99}</span>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-4">Brand Identity</h3>
                  <p className="text-2xl font-black mb-1">{result.brand.name}</p>
                  <p className="text-slate-500 italic mb-4">"{result.brand.tagline}"</p>
                  
                  <div className="flex space-x-2 mt-6">
                     {result.brand.colors && Object.entries(result.brand.colors).map(([key, hex]:any) => (
                       <div key={key} className="w-10 h-10 rounded-full shadow-inner" style={{ backgroundColor: hex }} title={`${key}: ${hex}`} />
                     ))}
                  </div>
                </div>
              </div>

              {/* GENERATED LANDING PAGE & SOCIALS */}
              <div className="lg:col-span-2 space-y-6">
                 <div className="bg-slate-900 rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute -right-20 -top-20 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
                    <div className="relative z-10">
                      <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">Generated Landing Page</span>
                      <h1 className="text-5xl font-black mb-6 leading-tight" style={{ color: 'var(--accent-hex, #fff)' }}>{result.landing.heroHeadline}</h1>
                      <p className="text-xl text-slate-300 mb-8 max-w-xl">{result.landing.heroSubheadline}</p>
                      <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition shadow-xl" style={{ backgroundColor: 'var(--primary-hex, #fff)' }}>
                        {result.landing.ctaText}
                      </button>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {result.social?.posts?.map((post:any, idx:number) => (
                      <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition">
                        <div className="flex items-center space-x-2 mb-4">
                          <CheckCircle2 className="w-5 h-5 text-blue-500" />
                          <span className="font-bold text-slate-700">{post.platform}</span>
                        </div>
                        <p className="text-slate-600 mb-4">{post.content}</p>
                        <p className="text-blue-500 text-sm">{post.hashtags?.join(" ")}</p>
                      </div>
                    ))}
                 </div>
              </div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
