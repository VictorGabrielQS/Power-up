export function Select(props) {
  return (
      <select
        className="
          relative w-full appearance-none rounded-lg
          border border-zinc-900/10
          bg-transparent px-2 py-1.5
          text-zinc-900 placeholder:text-zinc-500
          focus:outline-none
          dark:border-white/10 dark:bg-white/5 dark:text-white
        "
        {...props}
      />
  );
}
