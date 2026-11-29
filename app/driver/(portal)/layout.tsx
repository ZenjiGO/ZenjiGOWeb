"use client";

import { usePathname } from "next/navigation";
import { PortalShell } from "@/components/portal/shell";

const items = [
  { href: "/driver/dashboard", label: "Overview" },
  { href: "/driver/requests", label: "Ride requests" },
  { href: "/driver/active", label: "Active ride" },
  { href: "/driver/earnings", label: "Earnings" },
  { href: "/driver/history", label: "Ride history" },
  { href: "/driver/chat", label: "Messages" },
  { href: "/driver/profile", label: "Profile" },
  { href: "/driver/application-status", label: "Application" },
];

const titles: Record<string, string> = {
  "/driver/dashboard": "Overview",
  "/driver/requests": "Ride requests",
  "/driver/active": "Active ride",
  "/driver/earnings": "Earnings",
  "/driver/history": "Ride history",
  "/driver/chat": "Messages",
  "/driver/profile": "Profile",
  "/driver/application-status": "Application",
};

export default function DriverPortalLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <PortalShell role="driver" title={titles[path] || "Driver"} items={items}>
      {children}
    </PortalShell>
  );
}
