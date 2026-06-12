import { motion } from "framer-motion";

export default function FeatureCard({ icon, title, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative p-7 rounded-2xl bg-card border border-white/5 hover:border-neon/40 transition-all duration-300 hover:shadow-neon"
    >
      <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-neon/20 to-accent/20 text-neon text-2xl mb-5 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}
