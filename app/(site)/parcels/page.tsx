import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Parcel delivery",
  description: "Send documents, shopping, or a gift across Zanzibar. A verified driver carries it, and you follow the trip until handover.",
};

const steps = [
  ["01", "Tracked in transit", "If something is damaged or lost, tell support and we follow it up with you and the driver."],
  ["02", "Receiver details", "Name, phone, a description and the weight, so the driver arrives ready."],
  ["03", "Now or later", "Pick a date and time. Pay with cash, mobile money, card or wallet."],
  ["04", "Updates", "The driver stays on the map, with SMS until the parcel is handed over."],
];

export default function ParcelsPage() {
  return (
    <section className="section">
      <div className="wrap split">
        <img className="frame" src="/images/parcel-delivery.jpg" alt="A ZenjiGO courier with a branded delivery box" width={1280} height={720} />
        <div>
          <p className="kicker">Parcel delivery</p>
          <h1 className="display">Send it across the island</h1>
          <p className="sub">Documents, shopping, market goods or a gift. The driver is verified, and you see the trip until handover.</p>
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
            <Link className="btn btn-primary" href="/rider/parcels">Send a parcel</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
