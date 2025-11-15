export function Logo() {
  return (
    <svg
      viewBox="0 0 300 80"
      className="h-10 text-zinc-950 dark:text-white"
      role="img"
      aria-label="Power Up logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ícone (raio) */}
      <path
        d="M20 6 L54 6 L42 32 L66 32 L24 74 L36 46 L14 46 Z"
        fill="#FF3B30"
      />

      {/* Texto em uma linha */}
      <text
        x="90"
        y="50"
        fill="currentColor"
        fontFamily="Inter, system-ui, -apple-system, 'Helvetica Neue', Arial"
        fontWeight="800"
        fontSize="34"
        letterSpacing="1"
      >
        POWER UP
      </text>
    </svg>
  );
}
