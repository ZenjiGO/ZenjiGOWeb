"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Mark } from "./mark";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#rides", label: "Ride" },
  { href: "/#drive", label: "Drive" },
];

export function StageNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="stage-nav">
      <Link href="/" className="stage-logo" aria-label="ZenjiGO home">
        <span className="stage-logo-mark">
          <Mark size={18} />
        </span>
      </Link>
      <nav className="stage-links" aria-label="Landing">
        {links.map((link) => (
          <Link key={link.label} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <Link className="stage-go" href="/rider/register">
        Book a ride
      </Link>
      <button className="stage-menu" type="button" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
        {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
      </button>
      {open ? (
        <div className="stage-sheet">
          {links.map((link) => (
            <Link key={link.label} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link href="/rider/login" onClick={() => setOpen(false)}>Rider sign in</Link>
        </div>
      ) : null}
    </div>
  );
}
