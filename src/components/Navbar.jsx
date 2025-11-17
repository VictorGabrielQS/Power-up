// components/Navbar.jsx
import { motion } from "framer-motion";
import { Logo } from "./Logo";

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full py-4 flex justify-between items-center 
                 border-b border-zinc-300 dark:border-zinc-800"
    >
      <Logo className="h-6" />

      <div className="flex gap-4 text-zinc-700 dark:text-zinc-300">
        <button className="hover:text-black dark:hover:text-white transition">
          Perfil
        </button>
        <button className="hover:text-black dark:hover:text-white transition">
          Configurações
        </button>
      </div>
    </motion.header>
  );
}
