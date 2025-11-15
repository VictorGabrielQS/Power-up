import { Link } from "react-router-dom";


export function Text({ children }) {
  return <p className="text-zinc-600 dark:text-zinc-400">{children}</p>;
}

export function Strong({ children }) {
  return <strong className="font-semibold underline">{children}</strong>;
}

export function TextLink({ children, to }) {
  return (
    <Link
      to={to}
      className="text-zinc-950 dark:text-white text-base text-sm/10"
    >
      {children}
    </Link>
  );
}
