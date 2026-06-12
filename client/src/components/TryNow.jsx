import { motion } from "framer-motion";
import { FiMessageSquare, FiSearch } from "react-icons/fi";

export default function TryNow() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">Get Started</span>
          <h2 className="text-3xl md:text-4xl font-bold">Try <span className="gradient-text">NetraSecure AI</span> Now</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="p-8 rounded-2xl bg-card border border-white/5 hover:border-neon/30 transition text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-neon/10 flex items-center justify-center text-neon mb-5"><FiMessageSquare size={28}/></div>
            <h3 className="text-xl font-bold mb-2">AI Chatbot</h3>
            <p className="text-gray-400 text-sm mb-6">Get instant answers to your cybersecurity questions.</p>
            <a href="#chatbot" className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-neon to-neonDark text-base font-bold text-sm hover:opacity-90 transition shadow-neon">Start Chat</a>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="p-8 rounded-2xl bg-card border border-white/5 hover:border-accent/30 transition text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-5"><FiSearch size={28}/></div>
            <h3 className="text-xl font-bold mb-2">Scan Your URL</h3>
            <p className="text-gray-400 text-sm mb-6">Check if a link is safe or potentially malicious.</p>
            <a href="#scanner" className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-accent to-accentDark text-base font-bold text-sm hover:opacity-90 transition">Scan Now</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}