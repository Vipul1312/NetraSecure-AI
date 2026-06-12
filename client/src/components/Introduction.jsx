import { motion } from "framer-motion";
import { FiCpu, FiShield, FiActivity, FiUsers, FiCheckCircle } from "react-icons/fi";

export default function Introduction() {
  const points = [
    "AI-powered threat analysis and smart security assistance",
    "Unified ecosystem combining multiple security tools",
    "Intelligent vulnerability scanning and cybersecurity awareness",
    "Modern users and businesses using advanced AI systems",
  ];

  const cards = [
    { icon: <FiCpu size={22} />, label: "AI" },
    { icon: <FiShield size={22} />, label: "Protect" },
    { icon: <FiActivity size={22} />, label: "Monitor" },
    { icon: <FiUsers size={22} />, label: "Serve" },
  ];

  return (
    <section id="introduction" className="relative py-24 px-6 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">About</motion.span>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-3xl md:text-4xl font-bold mb-6">
              What is <span className="gradient-text">NetraSecure AI</span>?
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="text-gray-400 mb-4 leading-relaxed">
              NetraSecure AI is an intelligent cybersecurity platform designed to simplify digital protection using advanced artificial intelligence technologies.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }} className="text-gray-400 mb-4 leading-relaxed">
              The platform combines AI-powered threat analysis, smart security assistance, vulnerability scanning, and cybersecurity awareness into a unified ecosystem for modern users and businesses.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="text-gray-400 mb-8 leading-relaxed">
              Unlike traditional security tools, NetraSecure AI focuses on real-time intelligence, automation, accessibility, and user-friendly security experiences.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="space-y-3">
              {points.map((p, i) => (
                <div key={i} className="flex items-start gap-3">
                  <FiCheckCircle className="text-neon mt-0.5 shrink-0" size={16} />
                  <p className="text-gray-400 text-sm">{p}</p>
                </div>
              ))}
            </motion.div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-neon/5 rounded-3xl blur-2xl" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative grid grid-cols-2 gap-4">
              {cards.map((c, i) => (
                <div key={i} className="p-8 rounded-2xl bg-card border border-white/5 flex flex-col items-center justify-center gap-3 hover:border-neon/30 transition">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon/20 to-neonDark/20 flex items-center justify-center text-neon">{c.icon}</div>
                  <span className="text-sm font-semibold text-gray-300">{c.label}</span>
                </div>
              ))}
              <div className="col-span-2 p-6 rounded-2xl bg-gradient-to-r from-neon/10 to-accent/10 border border-neon/20 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-neon/20 flex items-center justify-center text-neon"><FiShield size={22} /></div>
                <div>
                  <div className="font-bold text-white">99.9% Uptime</div>
                  <div className="text-gray-400 text-sm">Always-on protection</div>
                </div>
                <div className="ml-auto text-2xl font-extrabold gradient-text">N</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}