export function Button({ children, ...props }) {
  return (
    <button
      {...props}
      className="w-full rounded-lg bg-zinc-900 dark:bg-zinc-600 text-white 
                 px-4 py-2 font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-500
                 transition"
    >
      {children}
    </button>
  );
}
