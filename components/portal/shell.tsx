"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { api, clearTokens, getRole, isLoggedIn } from "@/lib/api";
import { Mark } from "@/components/mark";
import { ThemeButton } from "@/components/toast";

export function PortalShell({
  role,
  title,
  items,
  children,
}: {
  role: "rider" | "driver";
  title: string;
  items: Array<{ href: string; label: string }>;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isLoggedIn() || getRole() !== role) {
      router.replace(role === "rider" ? "/rider/login" : "/driver/login");
      return;
    }
    setReady(true);
  }, [role, router]);

  async function logout() {
    try {
      await api.auth.logout();
    } catch {
      clearTokens();
    }
    router.replace(role === "rider" ? "/rider/login" : "/driver/login");
  }

  if (!ready) return <p className="content muted">Checking your session</p>;

  return (
    <div className="shell">
      <button className={open ? "overlay show" : "overlay"} type="button" aria-label="Close menu" onClick={() => setOpen(false)} />
      <aside className={open ? "side open" : "side"}>
        <Link href="/" className="brand" style={{ padding: "8px 10px" }}>
          <Mark />
          ZenjiGO
        </Link>
        <p className="side-label">{role === "rider" ? "Your journey" : "On the road"}</p>
        <nav>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={path === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="side-label">Account</p>
        <button className="linkish" type="button" onClick={logout}>
          Sign out
        </button>
      </aside>
      <div className="main">
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button className="menu-btn" type="button" aria-label="Open menu" onClick={() => setOpen(true)}>
              <Menu size={18} strokeWidth={1.5} />
            </button>
            <h1>{title}</h1>
          </div>
          <ThemeButton />
        </header>
        <div className="content">{children}</div>
      </div>
    </div>
  );
}
