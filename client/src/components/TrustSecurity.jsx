import { motion } from "framer-motion";
import { FiCpu, FiShield, FiGlobe, FiAward, FiLock, FiStar } from "react-icons/fi";

export default function TrustSecurity() {
  const items = [
    { icon: <FiCpu size={22} />, title: "AI-Powered Architecture" },
    { icon: <FiShield size={22} />, title: "Security-First Design" },
    { icon: <FiGlobe size={22} />, title: "Startup India Registered" },
    { icon: <FiAward size={22} />, title: "MCA Registered Company" },
    { icon: <FiLock size={22} />, title: "Privacy-Focused Infrastructure" },
    { icon: <FiStar size={22} />, title: "Privacy-Ready Ecosystem" },
  ];

  return (
    <section id="trust" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">Trust</span>
          <h2 className="text-3xl md:text-4xl font-bold">Built for <span className="gradient-text">Trust & Security</span></h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {items.map((it, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }} className="p-5 rounded-2xl bg-card border border-white/5 hover:border-neon/30 transition flex flex-col items-center text-center gap-3">
              <div className="text-neon">{it.icon}</div>
              <p className="text-xs font-semibold text-gray-300 leading-tight">{it.title}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-card border border-white/5">
            <span className="text-orange-400 font-bold text-lg">#startupindia</span>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-card border border-white/5">
            <span className="text-blue-400 font-bold">MCA</span>
            <span className="text-gray-400 text-sm">Ministry of Corporate Affairs</span>
          </div>
        </div>
      </div>
    </section>
  );
}