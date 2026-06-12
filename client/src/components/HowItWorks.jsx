import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    { num: "1", title: "User Input", desc: "User submits a request or scans a URL/device." },
    { num: "2", title: "AI Analysis", desc: "AI engine analyzes potential threats and vulnerabilities." },
    { num: "3", title: "Smart Insights", desc: "Security intelligence generates insights and recommendations." },
    { num: "4", title: "Actionable Protection", desc: "User receives actionable protection guidance in real time." },
  ];

  return (
    <section id="how" className="relative py-24 px-6 bg-surface/40">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">Process</span>
          <h2 className="text-3xl md:text-4xl font-bold">How <span className="gradient-text">NetraSecure AI</span> Works</h2>
        </motion.div>
        <div className="relative">
          <div className="hidden md:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon/30 to-transparent" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="relative flex flex-col items-center text-center p-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon/20 to-neonDark/20 border border-neon/40 flex items-center justify-center text-2xl font-extrabold gradient-text mb-5 relative z-10 shadow-neon">{s.num}</div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}