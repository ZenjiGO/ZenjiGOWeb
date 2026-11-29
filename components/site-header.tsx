"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Mark } from "./mark";
import { ThemeButton } from "./toast";

const links = [
  { href: "/", label: "Home" },
  { href: "/#products", label: "Products" },
  { href: "/features", label: "Features" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  if (path === "/") return null;

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="ZenjiGO home">
          <Mark />
          ZenjiGO
        </Link>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} aria-current={path === link.href ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <ThemeButton />
          <Link className="btn btn-quiet" href="/rider/login">
            Rider sign in
          </Link>
          <Link className="btn btn-primary btn-sm" href="/driver/login">
            Drive with us
          </Link>
          <button className="menu-btn" type="button" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      <nav className={open ? "mobile-nav open" : "mobile-nav"} aria-label="Mobile">
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
        <Link href="/rider/login" onClick={() => setOpen(false)}>
          Rider sign in
        </Link>
        <Link href="/driver/register" onClick={() => setOpen(false)}>
          Drive with us
        </Link>
      </nav>
    </header>
  );
}
