import { motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";

function ShieldSVG() {
  return (
    <svg viewBox="0 0 400 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="glowOuter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="shieldGrad" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#0e4a6e" />
          <stop offset="100%" stopColor="#020b14" />
        </radialGradient>
        <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="50%" stopColor="#0055aa" />
          <stop offset="100%" stopColor="#ff7b00" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="nGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#0088cc" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glowStrong">
          <feGaussianBlur stdDeviation="8" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <ellipse cx="200" cy="210" rx="180" ry="180" fill="url(#glowOuter)" />
      <ellipse cx="200" cy="210" rx="120" ry="120" fill="#00d4ff" fillOpacity="0.05" />
      <circle cx="200" cy="210" r="155" stroke="#00d4ff" strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="4 6" />
      <circle cx="200" cy="210" r="130" stroke="#00d4ff" strokeWidth="0.3" strokeOpacity="0.15" strokeDasharray="2 8" />
      <path d="M200 40 L340 100 L340 220 C340 300 270 370 200 395 C130 370 60 300 60 220 L60 100 Z" fill="url(#shieldGrad)" stroke="url(#edgeGrad)" strokeWidth="2.5" filter="url(#glow)" />
      <path d="M200 55 L325 108 L325 218 C325 290 262 355 200 378 C138 355 75 290 75 218 L75 108 Z" fill="none" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.3" />
      <path d="M200 75 L310 120 L310 215 C310 278 254 338 200 358 C146 338 90 278 90 215 L90 120 Z" fill="#00d4ff" fillOpacity="0.04" />
      <text x="200" y="240" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="90" fill="url(#nGrad)" filter="url(#glowStrong)" letterSpacing="-4">N</text>
      <circle cx="200" cy="210" r="60" fill="none" stroke="#00d4ff" strokeWidth="0.5" strokeOpacity="0.4" strokeDasharray="3 5" />
      <g filter="url(#glow)">
        <circle cx="340" cy="130" r="28" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5" strokeOpacity="0.8" />
        <text x="340" y="124" textAnchor="middle" fontSize="10" fill="#00d4ff" fontFamily="Inter" fontWeight="600">THREAT</text>
        <text x="340" y="136" textAnchor="middle" fontSize="10" fill="#00d4ff" fontFamily="Inter" fontWeight="600">DETECTED</text>
        <circle cx="340" cy="145" r="4" fill="#ff4444" />
        <circle cx="340" cy="145" r="4" fill="#ff4444" fillOpacity="0.4">
          <animate attributeName="r" values="4;8;4" dur="1.5s" repeatCount="indefinite" />
          <animate attributeName="fill-opacity" values="0.4;0;0.4" dur="1.5s" repeatCount="indefinite" />
        </circle>
      </g>
      <g filter="url(#glow)">
        <rect x="272" y="310" width="90" height="38" rx="8" fill="#0a1628" stroke="#00ff88" strokeWidth="1" strokeOpacity="0.8" />
        <circle cx="288" cy="329" r="5" fill="#00ff88" />
        <text x="300" y="325" fontSize="9" fill="#00ff88" fontFamily="Inter" fontWeight="600">SYSTEM</text>
        <text x="300" y="336" fontSize="9" fill="#aaffcc" fontFamily="Inter">Protected</text>
      </g>
      <g filter="url(#glow)">
        <rect x="38" y="290" width="80" height="38" rx="8" fill="#0a1628" stroke="#ff7b00" strokeWidth="1" strokeOpacity="0.8" />
        <text x="78" y="306" textAnchor="middle" fontSize="9" fill="#ff7b00" fontFamily="Inter" fontWeight="600">RISK LEVEL</text>
        <rect x="48" y="312" width="60" height="6" rx="3" fill="#1a1a2e" />
        <rect x="48" y="312" width="18" height="6" rx="3" fill="#ff7b00" />
        <text x="78" y="328" textAnchor="middle" fontSize="8" fill="#888" fontFamily="Inter">LOW</text>
      </g>
      <g opacity="0.6">
        <circle cx="155" cy="155" r="3" fill="#00d4ff">
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="0s" />
        </circle>
        <circle cx="245" cy="170" r="2" fill="#ff7b00">
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="0.7s" />
        </circle>
        <circle cx="170" cy="260" r="2.5" fill="#00ff88">
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="1.4s" />
        </circle>
      </g>
    </svg>
  );
}

export default function Hero() {
  const stats = [
    { value: "10K+", label: "Threats Detected" },
    { value: "5K+", label: "Active Users" },
    { value: "99.9%", label: "Accuracy" },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="glow-orb w-[500px] h-[500px] bg-neon -top-32 -left-32" />
      <div className="glow-orb w-[400px] h-[400px] bg-accent bottom-0 -right-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold rounded-full border border-neon/40 text-neon bg-neon/5 uppercase tracking-widest">
              AI-Powered Cybersecurity Platform
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] mb-6">
              AI-Powered <br />
              <span className="gradient-text">Cybersecurity</span> <br />
              for the Modern <br />
              Digital World
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-gray-400 text-base max-w-lg mb-4 leading-relaxed">
              NetraSecure AI protects your digital world with intelligent threat detection, real-time scanning, and advanced AI technology.
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-gray-500 text-sm mb-8">
              Trusted by startups, businesses & security-conscious individuals worldwide.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap gap-4 mb-12">
              <a href="#features" className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-neon to-neonDark text-base font-bold text-sm hover:opacity-90 transition shadow-neon">
                Explore Platform <FiArrowRight />
              </a>
              <a href="#scanner" className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/20 text-gray-300 hover:border-neon/50 hover:text-neon transition text-sm font-semibold">
                <FiDownload size={15} /> Download App
              </a>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex items-center gap-8">
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="text-2xl font-extrabold gradient-text">{s.value}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-neon/5 blur-3xl" />
            <div className="relative w-full max-w-md mx-auto">
              <ShieldSVG />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}