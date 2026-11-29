import type { Metadata } from "next";
import { ORG_EMAIL } from "@/lib/config";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <header className="wrap page-head">
        <h1>About ZenjiGO</h1>
        <p className="lede">Getting around Zanzibar, with a fare you can see and a driver who has been checked.</p>
      </header>
      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <h2>Our story</h2>
            <p>
              ZenjiGO started from a plain idea: make getting around Zanzibar as reliable as the island is easy to love. A boda to the market, a bajaji for the family, a taxi to the airport. You are matched with a verified local driver.
            </p>
            <p>
              The same account serves riders and drivers. Fares are shown first, the trip is tracked, payment can be cash or mobile money, and driver earnings are visible per trip.
            </p>
          </div>
          <div className="meta-row" style={{ border: "1px solid var(--line)", borderRadius: 16, padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div><b>3</b><span>Ride types</span></div>
            <div><b>24/7</b><span>Support</span></div>
            <div><b>Live</b><span>Tracking</span></div>
            <div><b>Local</b><span>Drivers</span></div>
          </div>
        </div>
      </section>
      <section className="section" id="founder">
        <div className="wrap split">
          <div className="card" style={{ minHeight: 280, display: "grid", alignContent: "end" }}>
            <p className="kicker">Founder</p>
            <p className="stat" style={{ fontFamily: "var(--serif)", fontSize: 48 }}>AA</p>
            <p className="muted">Arif Ali · Unguja, Zanzibar</p>
          </div>
          <div>
            <p className="kicker">Founder</p>
            <h2 className="display">Arif Ali</h2>
            <p className="sub">Tanzanian, Zanzibari, businessman. Born in Unguja.</p>
            <div className="steps">
              <div className="step"><em>School</em><div><h3>Bachelor of Business Administration</h3><p>Lovely Professional University, 2026</p></div></div>
              <div className="step"><em>Start</em><div><h3>ZenjiGO, October 2026</h3><p>Everyday travel on Unguja and Pemba.</p></div></div>
              <div className="step"><em>Born</em><div><h3>5 August 2003</h3><p>Unguja, Zanzibar, Tanzania</p></div></div>
            </div>
            <div className="hero-actions">
              <a className="btn btn-secondary" href="mailto:Binarifali002@gmail.com">Email the founder</a>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="display">Values</h2>
          <div className="feature-list">
            <article>
              <h3>Safety first</h3>
              <p>Verified drivers, document checks, and support on the trip.</p>
            </article>
            <article>
              <h3>Fair and transparent</h3>
              <p>A quote before the ride. Earnings a driver can read. No hidden fee in the fare screen.</p>
            </article>
            <article>
              <h3>Community</h3>
              <p>Built for Zanzibar, with local drivers earning on the island.</p>
            </article>
          </div>
        </div>
      </section>
      <p className="wrap note" style={{ paddingBottom: 32 }}>Support: {ORG_EMAIL}</p>
    </>
  );
}
