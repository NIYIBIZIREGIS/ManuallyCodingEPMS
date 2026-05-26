import { createContext, useContext, useState, useCallback, useMemo } from "react";
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from "react-icons/fa";

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

const icons = {
  success: FaCheckCircle,
  error: FaExclamationCircle,
  info: FaInfoCircle,
};

const styles = {
  success: "bg-indigo-600 text-white",
  error: "bg-red-600 text-white",
  info: "bg-blue-600 text-white",
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "info", duration = 4000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type, exiting: false }]);
    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 300);
    }, duration);
  }, []);

  const toast = useMemo(() => ({
    success: (msg) => addToast(msg, "success"),
    error: (msg) => addToast(msg, "error"),
    info: (msg) => addToast(msg, "info"),
  }), [addToast]);

  return (
    <ToastContext.Provider value={{ addToast, toast }}>
      {children}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 min-w-[320px]">
        {toasts.map(({ id, message, type, exiting }) => {
          const Icon = icons[type];
          return (
            <div
              key={id}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg ${styles[type]} ${exiting ? "toast-exit" : "toast-enter"}`}
            >
              <Icon className="text-lg shrink-0" />
              <span className="text-sm flex-1">{message}</span>
              <button onClick={() => setToasts((prev) => prev.filter((t) => t.id !== id))} className="text-white/80 hover:text-white">
                <FaTimes />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
