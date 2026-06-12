import { motion } from "framer-motion";
import { FiCpu, FiLayers, FiMousePointer, FiTrendingUp, FiLock } from "react-icons/fi";

export default function WhyChoose() {
  const reasons = [
    { icon: <FiCpu size={20} />, title: "AI-Driven Protection", desc: "Advanced artificial intelligence integrated into cybersecurity workflows." },
    { icon: <FiLayers size={20} />, title: "Unified Security Platform", desc: "One intelligent platform accommodating multiple disconnected tools." },
    { icon: <FiMousePointer size={20} />, title: "User-Friendly Experience", desc: "Simple and accessible ecosystem designed for both technical and non-technical users." },
    { icon: <FiTrendingUp size={20} />, title: "Scalable Infrastructure", desc: "Built for startups, businesses and enterprises for future-ready digital environments." },
    { icon: <FiLock size={20} />, title: "Privacy Focused", desc: "Strong focus on data protection, privacy, and ethical AI practices." },
  ];

  return (
    <section className="relative py-24 px-6 bg-surface/40">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">Why Us</span>
          <h2 className="text-3xl md:text-4xl font-bold">Why Choose <span className="gradient-text">NetraSecure AI</span>?</h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {reasons.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="p-6 rounded-2xl bg-card border border-white/5 hover:border-neon/30 transition text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon/20 to-neonDark/20 flex items-center justify-center text-neon mb-4">{r.icon}</div>
              <h3 className="text-sm font-bold mb-2 text-white">{r.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}