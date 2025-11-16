import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";





export function PasswordInput({ value, onChange, placeholder }) {
    const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full">
      <input
        type={showPassword ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg border border-zinc-900/10 bg-transparent px-2 py-1.5
          text-zinc-900 placeholder:text-zinc-500 focus:outline-none
          dark:border-white/10 dark:bg-white/5 dark:text-white"
      />
      <button 
      type="button"
      onClick={() => setShowPassword(!showPassword)}
    className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-700"
      >
         {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
      </button>
    
    </div>
  );
}