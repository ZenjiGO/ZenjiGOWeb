import Link from "next/link";
import { ORG_EMAIL, ORG_INSTAGRAM, ORG_PHONE, ORG_PHONE_TEL } from "@/lib/config";
import { Mark } from "./mark";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <div className="brand">
            <Mark />
            ZenjiGO
          </div>
          <p style={{ maxWidth: 280, marginTop: 12 }}>
            Boda, bajaji and taxi rides across Zanzibar, with a trip PIN, live tracking and mobile money.
          </p>
        </div>
        <div>
          <h2>Products</h2>
          <ul>
            <li><Link href="/#rides">Ride</Link></li>
            <li><Link href="/parcels">Parcel delivery</Link></li>
            <li><Link href="/tours">Tours</Link></li>
            <li><Link href="/#drive">Drive</Link></li>
          </ul>
        </div>
        <div>
          <h2>Ride</h2>
          <ul>
            <li><Link href="/rider/register">Create account</Link></li>
            <li><Link href="/rider/login">Rider sign in</Link></li>
            <li><Link href="/features">Features</Link></li>
          </ul>
        </div>
        <div>
          <h2>Drive</h2>
          <ul>
            <li><Link href="/driver/register">Become a driver</Link></li>
            <li><Link href="/driver/login">Driver sign in</Link></li>
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
            <li><Link href="/delete-account">Delete account</Link></li>
            <li><a href={`tel:${ORG_PHONE_TEL}`}>{ORG_PHONE}</a></li>
            <li><a href={`mailto:${ORG_EMAIL}`}>{ORG_EMAIL}</a></li>
            <li><a href={ORG_INSTAGRAM}>Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>© {year} ZenjiGO</span>
        <span>Zanzibar, Tanzania</span>
      </div>
    </footer>
  );
}
