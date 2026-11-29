import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Features",
  description: "Live tracking, trip PIN, SMS updates, wallet and mobile money for riders and drivers in Zanzibar.",
};

const riders = [
  ["Instant booking", "Pickup, drop-off, then boda, bajaji and taxi fares side by side."],
  ["Live tracking", "Follow the driver from acceptance to the destination."],
  ["Secure trip PIN", "A private 4-digit PIN, also sent by SMS, starts the ride."],
  ["Wallet and payments", "Cash, mobile money, card or wallet."],
  ["SMS and in-app updates", "Verification codes, driver details and receipts."],
  ["Saved places", "Home, work and favourites for the next booking."],
  ["Promotions", "Promo codes at checkout."],
  ["Parcels and tours", "Island delivery and guided tours with local drivers."],
  ["Ratings and history", "Rate the trip and keep the receipt."],
];

const drivers = [
  ["Go online when you choose", "Online to earn, offline when you are done."],
  ["Accept and run the trip", "Nearby requests, navigation to pickup, and the rider’s PIN to start."],
  ["Earnings and payouts", "Per trip, commission, and a payout request."],
  ["Registration", "Phone by SMS, documents, then application status."],
  ["Status by SMS", "A message when the application is approved and when a payout is processed."],
  ["Chat and support", "Message riders and reach the support team in the app."],
];

export default function FeaturesPage() {
  return (
    <>
      <header className="wrap page-head">
        <h1>Built for the trip, and for the driver</h1>
        <p className="lede">The same tools on the phone and on the web: a PIN, a map, and a way to pay.</p>
      </header>
      <section className="section">
        <div className="wrap">
          <div className="section-intro">
            <p className="kicker">For riders</p>
            <h2 className="display">Book, follow, pay</h2>
          </div>
          <div className="feature-list">
            {riders.map(([title, body]) => (
              <article key={title}><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-intro">
            <p className="kicker">For drivers</p>
            <h2 className="display">The day’s work, from one phone</h2>
          </div>
          <div className="feature-list">
            {drivers.map(([title, body]) => (
              <article key={title}><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
          <div className="band">
            <div>
              <h2 className="display">A verified number and a trip PIN</h2>
              <p className="sub">That is the start of a ZenjiGO account.</p>
            </div>
            <div className="hero-actions" style={{ marginTop: 0 }}>
              <Link className="btn btn-primary" href="/rider/register">Sign up as a rider</Link>
              <Link className="btn btn-secondary" href="/driver/register">Become a driver</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
