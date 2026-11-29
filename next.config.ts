import type { NextConfig } from "next";

const pages: Array<[string, string]> = [
  ["index.html", "/"],
  ["about.html", "/about"],
  ["features.html", "/features"],
  ["contact.html", "/contact"],
  ["privacy.html", "/privacy"],
  ["delete-account.html", "/delete-account"],
];

const rider = [
  "login",
  "register",
  "dashboard",
  "book",
  "ride",
  "history",
  "wallet",
  "payments",
  "saved",
  "parcels",
  "tours",
  "promotions",
  "chat",
  "profile",
];

const driver = [
  "login",
  "register",
  "dashboard",
  "requests",
  "active",
  "earnings",
  "history",
  "profile",
  "chat",
  "application-status",
];

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      ...pages.map(([source, destination]) => ({
        source: `/${source}`,
        destination,
        permanent: false,
      })),
      ...rider.map((page) => ({
        source: `/rider/${page}.html`,
        destination: `/rider/${page}`,
        permanent: false,
      })),
      ...driver.map((page) => ({
        source: `/driver/${page}.html`,
        destination: `/driver/${page}`,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
