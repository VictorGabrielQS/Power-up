export function PasswordChanceLayout({ children }) {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-zinc-100 dark:bg-zinc-900 p-4">
      <div className="w-full max-w-sm mx-auto grid gap-8">
        {children}
      </div>
    </main>
  );
}
