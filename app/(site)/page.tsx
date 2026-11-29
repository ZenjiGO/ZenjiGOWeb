import Link from "next/link";
import { Faq } from "@/components/faq";
import { LandingStage } from "@/components/landing-stage";
import { StageNav } from "@/components/stage-nav";
import { RIDE_TYPES } from "@/lib/config";
import { formatMoney } from "@/lib/format";

const ways = [
  {
    num: "01",
    title: "Ride",
    body: "Boda, bajaji and taxi on demand, with live tracking and a trip PIN.",
    href: "#rides",
    cta: "See rides",
    image: "/images/boda.webp",
    alt: "Boda on a Zanzibar road",
  },
  {
    num: "02",
    title: "Parcel",
    body: "A verified driver collects the goods and you follow them to the door.",
    href: "/parcels",
    cta: "Send a parcel",
    image: "/images/parcel-delivery.jpg",
    alt: "A parcel handed to a ZenjiGO driver",
  },
  {
    num: "03",
    title: "Tours",
    body: "Island tours with a local driver, on the date and pickup you choose.",
    href: "/tours",
    cta: "Browse tours",
    image: "/images/tours.jpg",
    alt: "A guided stop in Zanzibar",
  },
  {
    num: "04",
    title: "Drive",
    body: "Go online when you want and cash out earnings any day.",
    href: "#drive",
    cta: "Apply to drive",
    image: "/images/taxi.webp",
    alt: "A taxi ready for a ZenjiGO trip",
  },
] as const;

const perks = [
  ["01", "Your hours", "Go online when you want. Pause whenever you need."],
  ["02", "Daily payouts", "Cash out earnings any day to mobile money."],
  ["03", "Clear earnings", "See what you made per trip and per day."],
  ["04", "More than rides", "Parcels and tours sit alongside trip requests."],
  ["05", "Simple signup", "Verify your phone, then upload your documents."],
] as const;

export default function HomePage() {
  return (
    <div className="home">
      <StageNav />
      <div className="home-body">
      <LandingStage />

      <section className="section rides" id="rides">
        <div className="wrap">
          <div className="section-intro">
            <p className="kicker">Choose your ride</p>
            <h2 className="display">A ride for the street you are on</h2>
            <p className="sub">Stone Town lanes, a beach run, or the airport. The fare is shown before you book.</p>
          </div>
          <div className="vehicles">
            {RIDE_TYPES.map((ride) => (
              <article className="vehicle" key={ride.id}>
                <img src={ride.image} alt={`${ride.name} in Zanzibar`} width={640} height={349} />
                <div>
                  <p className="vehicle-kind">{ride.sw}</p>
                  <h3>{ride.name}</h3>
                  <p>{ride.blurb}</p>
                  <span className="from">From {formatMoney(ride.from)}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="note">Starting prices. The final fare depends on distance and time and is confirmed before you book.</p>
        </div>
      </section>

      <section className="section products" id="products">
        <div className="wrap">
          <div className="section-intro">
            <p className="kicker">Products</p>
            <h2 className="display">One account, four ways to move</h2>
            <p className="sub">Ride, send a parcel, book a local tour, or earn as a driver.</p>
          </div>
          <div className="ways">
            {ways.map((way) => {
              const inner = (
                <>
                  <div className="way-media">
                    <img src={way.image} alt={way.alt} width={640} height={480} />
                  </div>
                  <div className="way-copy">
                    <span className="way-num">{way.num}</span>
                    <h3>{way.title}</h3>
                    <p>{way.body}</p>
                    <span className="way-cta">{way.cta}</span>
                  </div>
                </>
              );

              return way.href.startsWith("/") ? (
                <Link className="way" href={way.href} key={way.num}>
                  {inner}
                </Link>
              ) : (
                <a className="way" href={way.href} key={way.num}>
                  {inner}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap split">
          <div>
            <p className="kicker">How it works</p>
            <h2 className="display">From the code to the drop-off</h2>
            <p className="sub">The fare is agreed in the app. You are not standing at the roadside haggling.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/rider/register">Start riding</Link>
            </div>
          </div>
          <div className="steps">
            <div className="step"><em>01</em><div><h3>Verify your phone</h3><p>A one-time SMS code, so only you can use the account.</p></div></div>
            <div className="step"><em>02</em><div><h3>Set pickup and drop-off</h3><p>Search a place or pin it, then compare boda, bajaji and taxi.</p></div></div>
            <div className="step"><em>03</em><div><h3>Meet a nearby driver</h3><p>Name, plate and your private trip PIN, by SMS and in the app.</p></div></div>
            <div className="step"><em>04</em><div><h3>Ride, pay, rate</h3><p>Share the PIN at pickup, follow the trip, then pay.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section safety" id="safety">
        <div className="wrap safety-inner">
          <div>
            <p className="kicker">Safety</p>
            <h2 className="display">The ride starts with your PIN</h2>
            <p className="sub">Share it only when you board.</p>
            <ul className="safety-lines">
              <li>Verified drivers</li>
              <li>Phone-verified accounts</li>
              <li>Private trip PIN</li>
              <li>Name, rating and plate before pickup</li>
            </ul>
          </div>
          <div className="pin-stage" aria-label="Example trip PIN 4 8 2 1">
            <div className="pin-row">
              {["4", "8", "2", "1"].map((digit) => (
                <span className="keycap" key={digit}>
                  {digit}
                </span>
              ))}
            </div>
            <p className="pin-meta">Ali Hassan · Bajaji</p>
          </div>
        </div>
      </section>

      <section className="section" id="drive">
        <div className="wrap split drive-split">
          <div className="drive-copy">
            <p className="kicker">Earn</p>
            <h2 className="display">Drive a boda, bajaji or taxi</h2>
            <p className="sub">Set your own hours. Fares are shown per trip, and payouts are yours to request.</p>
            <div className="steps">
              {perks.map(([num, title, body]) => (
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
              <Link className="btn btn-primary" href="/driver/register">Apply to drive</Link>
              <Link className="btn btn-quiet" href="/driver/login">Driver sign in</Link>
            </div>
          </div>
          <div className="drive-media">
            <img className="drive-cutout" src="/images/zenjigo-driver-portrait.webp" alt="A ZenjiGO driver in branded helmet and safety vest" width={864} height={1152} decoding="async" />
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap wrap-narrow" style={{ width: "min(760px, calc(100% - 48px))" }}>
          <div className="section-intro">
            <p className="kicker">Questions</p>
            <h2 className="display">Riding, driving, parcels, payment</h2>
          </div>
          <Faq />
        </div>
      </section>

      <section className="section">
        <div className="wrap band">
          <div>
            <h2 className="display">Open an account with your phone</h2>
            <p className="sub">An SMS code, then your first ride.</p>
          </div>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            <Link className="btn btn-primary" href="/rider/register">Sign up as a rider</Link>
            <Link className="btn btn-secondary" href="/rider/login">Sign in</Link>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
