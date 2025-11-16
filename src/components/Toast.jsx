import { useEffect } from "react";

export function Toast({ message, type = "error", onClose }) {
  // Remove automaticamente após 5 segundos
  useEffect(() => {
    if (!onClose) return; // garante que onClose exista
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
    warning: "bg-yellow-500",
  }[type];

  return (
    <div
      className={`fixed top-5 right-5 z-50 transition-all ${bgColor} text-white px-4 py-5 rounded shadow-lg flex items-center justify-between`}
    >
      <span>{message}</span>
    </div>
  );
}
