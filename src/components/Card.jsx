// components/DashCard.jsx
import { motion } from "framer-motion";

export function DashCard({ title, value, icon }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow 
                 border border-zinc-200 dark:border-zinc-800 
                 flex items-center gap-4"
    >
      <div className="text-3xl">{icon}</div>

      <div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{title}</p>
        <p className="text-xl font-semibold text-zinc-900 dark:text-white">
          {value}
        </p>
      </div>
    </motion.div>
  );
}
