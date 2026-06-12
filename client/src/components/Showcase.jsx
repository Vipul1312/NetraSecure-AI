import { motion } from "framer-motion";
import { FiCheckCircle, FiActivity, FiShield } from "react-icons/fi";

export default function Showcase() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">Platform</span>
          <h2 className="text-3xl md:text-4xl font-bold">Experience the Future of <span className="gradient-text">Digital Security</span></h2>
          <p className="text-gray-400 mt-3 max-w-2xl">Explore our powerful platform across web and mobile. Real-time scanning, AI chatbot, smart dashboards, and intelligent insights — all in one place.</p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <div className="rounded-2xl bg-card border border-white/5 overflow-hidden shadow-neon">
              <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5 bg-surface">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-3 text-xs text-gray-500">NetraSecure Dashboard</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-white">Security Overview</h4>
                  <span className="text-xs text-green-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400" /> Live</span>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[{ label: "Threats", val: "10K+", color: "text-red-400" }, { label: "Scanned", val: "5K+", color: "text-neon" }, { label: "Safe", val: "99%", color: "text-green-400" }].map((s, i) => (
                    <div key={i} className="p-3 rounded-xl bg-base border border-white/5 text-center">
                      <div className={`text-xl font-extrabold ${s.color}`}>{s.val}</div>
                      <div className="text-gray-500 text-xs mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Real-Time Threat Detection", status: "Active", color: "text-green-400", icon: <FiCheckCircle size={12} /> },
                    { label: "Intelligent AI Assistance", status: "Online", color: "text-neon", icon: <FiActivity size={12} /> },
                    { label: "Advanced Dashboard", status: "Enabled", color: "text-green-400", icon: <FiShield size={12} /> },
                    { label: "Secure & Easy-to-Use", status: "Active", color: "text-green-400", icon: <FiCheckCircle size={12} /> },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-base/60 border border-white/5">
                      <div className="flex items-center gap-2 text-gray-300 text-sm">{item.icon} {item.label}</div>
                      <span className={`text-xs font-semibold ${item.color}`}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-5">
            {[
              { title: "Real-Time Threat Detection", desc: "AI engine monitors and alerts on suspicious activity instantly.", pct: "88%", w: "88%", color: "from-neon to-neonDark", label: "Threat Coverage" },
              { title: "Intelligent AI Assistance", desc: "Ask security questions, get instant expert-level answers.", pct: "95%", w: "95%", color: "from-accent to-orange-400", label: "Response Accuracy" },
              { title: "Advanced Dashboard", desc: "Full visibility into your security posture in real time.", pct: "92%", w: "92%", color: "from-purple-500 to-purple-700", label: "Analytics Coverage" },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-card border border-white/5">
                <h4 className="font-bold text-white mb-1">{item.title}</h4>
                <p className="text-gray-400 text-sm mb-4">{item.desc}</p>
                <div className="h-2 rounded-full bg-base overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: item.w }} transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }} className={`h-full rounded-full bg-gradient-to-r ${item.color}`} />
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1"><span>{item.label}</span><span>{item.pct}</span></div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}