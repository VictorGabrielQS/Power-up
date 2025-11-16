// components/DashboardLayout.jsx
import { motion } from "framer-motion";

export function DashboardLayout({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen w-full bg-gradient-to-br from-zinc-50 via-zinc-100 to-zinc-200 
                 dark:from-zinc-900 dark:via-zinc-950 dark:to-black p-6"
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </motion.div>
  );
}
