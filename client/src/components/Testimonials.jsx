import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

export default function Testimonials() {
  const reviews = [
    { name: "Rohan Mehta", role: "CTO, TechNova", text: "NetraSecure AI has been a game changer for our digital security. The AI insights are incredibly accurate." },
    { name: "Ananya Singh", role: "Security Analyst", text: "The URL scanner and real-time alerts have helped us prevent multiple attacks. Highly recommended." },
    { name: "Vikram Patel", role: "Founder, SecureUp", text: "Finally, a platform that combines AI + Cybersecurity in such an easy and powerful way." },
  ];

  return (
    <section className="relative py-24 px-6 bg-surface/40">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold rounded-full border border-neon/30 text-neon bg-neon/5 uppercase tracking-widest">Reviews</span>
          <h2 className="text-3xl md:text-4xl font-bold">What Our <span className="gradient-text">Users Say</span></h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="p-7 rounded-2xl bg-card border border-white/5 hover:border-neon/20 transition">
              <div className="flex gap-1 text-accent mb-4">{[...Array(5)].map((_, k) => <FiStar key={k} size={14} className="fill-accent text-accent" />)}</div>
              <p className="text-gray-300 text-sm mb-6 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon to-accent flex items-center justify-center font-bold text-sm">{r.name.charAt(0)}</div>
                <div>
                  <p className="font-semibold text-sm text-white">{r.name}</p>
                  <p className="text-gray-500 text-xs">{r.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}