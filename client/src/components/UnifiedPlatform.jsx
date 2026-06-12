import { motion } from "framer-motion";
import { FiMessageSquare, FiSearch, FiShield, FiSmartphone, FiVideo, FiActivity } from "react-icons/fi";

export default function UnifiedPlatform() {
  const features = [
    { icon: <FiMessageSquare size={18} />, title: "AI Chatbot", sub: "Get Instant Answers", color: "text-neon", bg: "bg-neon/10" },
    { icon: <FiSearch size={18} />, title: "URL Scanner", sub: "Detect Malicious Links", color: "text-accent", bg: "bg-accent/10" },
    { icon: <FiSmartphone size={18} />, title: "Mobile Scanner", sub: "Secure Your Device", color: "text-green-400", bg: "bg-green-400/10" },
    { icon: <FiShield size={18} />, title: "Threat Detection", sub: "Monitor & Protect", color: "text-purple-400", bg: "bg-purple-400/10" },
    { icon: <FiVideo size={18} />, title: "Deepfake Detector", sub: "Stop Digital Fraud", color: "text-pink-400", bg: "bg-pink-400/10" },
    { icon: <FiActivity size={18} />, title: "Real-Time Monitoring", sub: "Instant Alerts", color: "text-yellow-400", bg: "bg-yellow-400/10" },
  ];

  return (
    <section className="relative py-24 px-6 bg-surface/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">Solutions</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Unified Platform. <span className="gradient-text">Complete Protection.</span></h2>
            <p className="text-gray-400 mb-8 leading-relaxed">Every security tool you need in one intelligent platform. From AI-powered threat detection to real-time monitoring — NetraSecure AI has you covered.</p>
            <a href="#scanner" className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-neon to-neonDark text-base font-bold text-sm hover:opacity-90 transition shadow-neon">Explore All Tools</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="absolute inset-0 bg-neon/5 rounded-3xl blur-2xl" />
            <div className="relative grid grid-cols-2 gap-3">
              <div className="col-span-2 flex items-center justify-center py-6 rounded-2xl bg-card border border-neon/20 mb-1">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon/30 to-neonDark/30 flex items-center justify-center text-3xl font-black gradient-text shadow-neon">N</div>
              </div>
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-white/5 hover:border-neon/20 transition">
                  <div className={`w-9 h-9 rounded-lg ${f.bg} flex items-center justify-center ${f.color} shrink-0`}>{f.icon}</div>
                  <div>
                    <div className="text-sm font-semibold text-white">{f.title}</div>
                    <div className="text-xs text-gray-500">{f.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}