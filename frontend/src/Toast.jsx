import { useState, useCallback, useEffect } from "react";

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const show = useCallback((type, title, msg, duration = 4000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, title, msg, duration }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration + 300);
  }, []);

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return { toasts, show, dismiss };
}

const ICONS = {
  error: (
    <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10 6v4M10 13h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
      <path d="M10 3L18 17H2L10 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M10 9v3M10 15h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  success: (
    <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M6.5 10.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

function Toast({ id, type, title, msg, duration, onDismiss }) {
  const [hiding, setHiding] = useState(false);

  function dismiss() {
    setHiding(true);
    setTimeout(() => onDismiss(id), 200);
  }

  useEffect(() => {
    const t = setTimeout(dismiss, duration);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: "12px",
      padding: "14px 16px", borderRadius: "12px", border: "0.5px solid",
      minWidth: "280px", maxWidth: "360px", pointerEvents: "all",
      marginBottom: "10px", fontFamily: "sans-serif",
      animation: hiding ? "toastOut 0.2s ease forwards" : "toastIn 0.25s ease",
      background: type === "error" ? "#fff5f5" : type === "warning" ? "#fffbeb" : "#f0fdf4",
      borderColor: type === "error" ? "#fca5a5" : type === "warning" ? "#fcd34d" : "#86efac",
    }}>
      <span style={{ color: type === "error" ? "#dc2626" : type === "warning" ? "#d97706" : "#16a34a", flexShrink: 0, marginTop: "1px" }}>
        {ICONS[type]}
      </span>
      <div style={{ flex: 1 }}>
        <p style={{ margin: "0 0 2px", fontSize: "13px", fontWeight: 500, color: type === "error" ? "#dc2626" : type === "warning" ? "#b45309" : "#15803d" }}>
          {title}
        </p>
        <p style={{ margin: 0, fontSize: "13px", color: "#6b7280", lineHeight: 1.45 }}>
          {msg}
        </p>
      </div>
      <button onClick={dismiss} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", padding: 0, flexShrink: 0 }}>
        <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}

export function ToastStack({ toasts, onDismiss }) {
  return (
    <div style={{ position: "fixed", top: "20px", right: "20px", zIndex: 9999, display: "flex", flexDirection: "column", pointerEvents: "none" }}>
      <style>{`
        @keyframes toastIn { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes toastOut { to { opacity: 0; transform: translateX(30px); } }
      `}</style>
      {toasts.map(t => <Toast key={t.id} {...t} onDismiss={onDismiss} />)}
    </div>
  );
}