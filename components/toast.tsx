"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ToastHost() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    let timer = 0;
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      setMessage(detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(""), 3600);
    };
    window.addEventListener("zenji-toast", onToast);
    return () => {
      window.removeEventListener("zenji-toast", onToast);
      window.clearTimeout(timer);
    };
  }, []);

  if (!message) return null;
  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}

export function ThemeButton() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    if (next === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("zenjigo_theme", next);
    } catch {
      /* ignore private mode */
    }
    setDark(next === "dark");
  }

  return (
    <button className="icon-btn" type="button" onClick={toggle} aria-label={dark ? "Switch to light" : "Switch to dark"}>
      {dark ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
    </button>
  );
}
