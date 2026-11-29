import Link from "next/link";

export function LandingStage() {
  return (
    <section className="stage">
      <h1>Boda, bajaji and taxi across Zanzibar</h1>
      <p>
        Book the ride, watch the driver arrive, and start the trip with a private PIN. Pay with cash, mobile money, or your wallet.
      </p>
      <div className="stage-scene">
        <img
          className="stage-phones"
          src="/mockups/phones.png"
          alt="ZenjiGO rider app: splash, choose a ride in Stone Town, and welcome"
          width={1280}
          height={1074}
        />
      </div>
      <div className="stage-stores">
        <Link className="store light" href="/rider/register">Create a rider account</Link>
        <Link className="store dark" href="/driver/register">Become a driver</Link>
      </div>
    </section>
  );
}
