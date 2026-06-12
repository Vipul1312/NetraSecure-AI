import { motion } from "framer-motion";
import { FiArrowRight, FiUsers } from "react-icons/fi";

function LockSVG() {
  return (
    <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-48 h-48 mx-auto">
      <defs>
        <radialGradient id="lg" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#00d4ff" stopOpacity="0.4"/><stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/></radialGradient>
        <linearGradient id="lb" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#0e4a6e"/><stop offset="100%" stopColor="#020b14"/></linearGradient>
        <filter id="lf"><feGaussianBlur stdDeviation="6" result="cb"/><feMerge><feMergeNode in="cb"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="100" cy="110" rx="80" ry="80" fill="url(#lg)"/>
      <rect x="45" y="100" width="110" height="90" rx="16" fill="url(#lb)" stroke="#00d4ff" strokeWidth="1.5" filter="url(#lf)"/>
      <path d="M65 100 L65 72 C65 50 135 50 135 72 L135 100" stroke="#00d4ff" strokeWidth="8" strokeLinecap="round" fill="none" filter="url(#lf)"/>
      <circle cx="100" cy="140" r="14" fill="#00d4ff" fillOpacity="0.2" stroke="#00d4ff" strokeWidth="2"/>
      <rect x="96" y="140" width="8" height="16" rx="4" fill="#00d4ff"/>
      <circle cx="100" cy="110" r="40" stroke="#00d4ff" strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="3 5"/>
    </svg>
  );
}

export default function FinalCTA() {
  return (
    <section className="relative py-24 px-6 bg-surface/40">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden border border-white/5 bg-gradient-to-br from-card to-surface p-12 grid-bg">
          <div className="glow-orb w-64 h-64 bg-neon -top-10 left-1/4"/>
          <div className="glow-orb w-64 h-64 bg-accent -bottom-10 right-1/4"/>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Protect Your Digital Future <span className="gradient-text">with AI</span></h2>
              <p className="text-gray-400 mb-8 leading-relaxed">Join the next generation of intelligent cyber security solutions powered by AI innovation.</p>
              <div className="flex flex-wrap gap-4">
                <a href="#scanner" className="flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-neon to-neonDark text-base font-bold text-sm hover:opacity-90 transition shadow-neon">Get Started <FiArrowRight size={14}/></a>
                <a href="#contact" className="flex items-center gap-2 px-7 py-3 rounded-xl border border-white/20 text-gray-300 hover:border-neon/50 hover:text-neon transition text-sm font-semibold"><FiUsers size={14}/> Contact Team</a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="flex justify-center">
              <LockSVG/>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}