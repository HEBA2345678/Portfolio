import { motion } from "framer-motion";

export default function SectionLabel({ fig, title, dark = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-10 md:mb-14"
    >
      {fig && <span className="eyebrow">{fig}</span>}
      <h2
        className={`mt-3 font-display text-3xl md:text-4xl font-medium tracking-tight ${
          dark ? "text-cloud" : "text-[#14171C]"
        }`}
      >
        {title}
      </h2>
    </motion.div>
  );
}
