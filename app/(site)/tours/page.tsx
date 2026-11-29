import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tours",
  description: "Stone Town, spice farms, beaches, and a sunset dhow with a local ZenjiGO driver. Compare packages, then choose the date and pickup.",
};

const steps = [
  ["01", "Packages", "Description, duration and price before you book."],
  ["02", "Your group", "Guests, date and time in East Africa Time, and the pickup point."],
  ["03", "A booking code", "It stays under My tour bookings so you can find it later."],
];

export default function ToursPage() {
  return (
    <section className="section">
      <div className="wrap split">
        <div>
          <p className="kicker">Tours</p>
          <h1 className="display">See the island with a driver you can check</h1>
          <p className="sub">Stone Town, spice farms, beaches, a sunset dhow. Compare packages, then choose the date and pickup.</p>
          <div className="steps">
            {steps.map(([num, title, body]) => (
              <div className="step" key={num}>
                <em>{num}</em>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/rider/tours">Browse tours</Link>
          </div>
        </div>
        <img className="frame" src="/images/tours2.jpg" alt="A ZenjiGO guide and bajaji with travelers in Stone Town" width={1152} height={864} />
      </div>
    </section>
  );
}
