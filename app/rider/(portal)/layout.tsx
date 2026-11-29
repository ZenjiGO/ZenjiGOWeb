"use client";

import { usePathname } from "next/navigation";
import { PortalShell } from "@/components/portal/shell";

const items = [
  { href: "/rider/dashboard", label: "Home" },
  { href: "/rider/book", label: "Book a ride" },
  { href: "/rider/history", label: "Ride history" },
  { href: "/rider/wallet", label: "Wallet" },
  { href: "/rider/payments", label: "Payments" },
  { href: "/rider/saved", label: "Saved places" },
  { href: "/rider/parcels", label: "Parcels" },
  { href: "/rider/tours", label: "Tours" },
  { href: "/rider/promotions", label: "Offers" },
  { href: "/rider/chat", label: "Messages" },
  { href: "/rider/profile", label: "Profile" },
];

const titles: Record<string, string> = {
  "/rider/dashboard": "Home",
  "/rider/book": "Book a ride",
  "/rider/ride": "Trip",
  "/rider/history": "Ride history",
  "/rider/wallet": "Wallet",
  "/rider/payments": "Payments",
  "/rider/saved": "Saved places",
  "/rider/parcels": "Parcels",
  "/rider/tours": "Tours",
  "/rider/promotions": "Offers",
  "/rider/chat": "Messages",
  "/rider/profile": "Profile",
};

export default function RiderPortalLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <PortalShell role="rider" title={titles[path] || "Rider"} items={items}>
      {children}
    </PortalShell>
  );
}
