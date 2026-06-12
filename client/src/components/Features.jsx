import { motion } from "framer-motion";
import { FiMessageSquare, FiSearch, FiShield, FiSmartphone, FiVideo, FiActivity, FiArrowRight } from "react-icons/fi";

export default function Features() {
  const features = [
    { icon: <FiMessageSquare size={22} />, title: "AI Security Assistant", description: "Interactive AI chatbot trained for cybersecurity awareness and intelligent AI guidance.", color: "from-neon/20 to-neonDark/20", iconColor: "text-neon" },
    { icon: <FiSearch size={22} />, title: "URL Threat Scanner", description: "Scan suspicious links and detect potential phishing or malicious websites instantly.", color: "from-accent/20 to-orange-900/20", iconColor: "text-accent" },
    { icon: <FiShield size={22} />, title: "Smart Threat Detection", description: "AI-driven analysis to identify unusual activities and potential risks.", color: "from-purple-500/20 to-purple-900/20", iconColor: "text-purple-400" },
    { icon: <FiSmartphone size={22} />, title: "Mobile Security Scanner", description: "Advanced mobile vulnerability analysis and deep-threat detection system.", color: "from-green-500/20 to-green-900/20", iconColor: "text-green-400" },
    { icon: <FiVideo size={22} />, title: "Deepfake Detection", description: "AI-powered detection system for manipulated images and digital fraud attempts.", color: "from-pink-500/20 to-pink-900/20", iconColor: "text-pink-400" },
    { icon: <FiActivity size={22} />, title: "Real-Time Monitoring", description: "Continuous security monitoring and instant alert mechanisms.", color: "from-yellow-500/20 to-yellow-900/20", iconColor: "text-yellow-400" },
  ];

  return (
    <section id="features" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">Features</span>
          <h2 className="text-3xl md:text-4xl font-bold">Powerful AI Security <span className="gradient-text">Features</span></h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }} whileHover={{ y: -6 }} className="p-6 rounded-2xl bg-card border border-white/5 hover:border-neon/30 transition-all duration-300 group">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center ${f.iconColor} mb-4 group-hover:scale-110 transition-transform`}>{f.icon}</div>
              <h3 className="text-base font-bold mb-2 text-white">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="mt-10 flex justify-center">
          <a href="#scanner" className="flex items-center gap-2 px-7 py-3 rounded-xl border border-neon/40 text-neon hover:bg-neon/10 transition text-sm font-semibold">
            View All Features <FiArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}