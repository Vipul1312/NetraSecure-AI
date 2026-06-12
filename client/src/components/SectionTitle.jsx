import { motion } from "framer-motion";

export default function SectionTitle({ badge, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-3xl mx-auto mb-14"
    >
      {badge && (
        <span className="inline-block px-4 py-1 mb-4 text-sm rounded-full border border-neon/30 text-neon bg-neon/5">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{title}</h2>
      {subtitle && <p className="text-gray-400 text-base md:text-lg">{subtitle}</p>}
    </motion.div>
  );
}
