import { RIDE_TYPES } from "@/lib/config";
import { formatMoney } from "@/lib/format";

export function RidePreview() {
  return (
    <div className="sheet" aria-hidden="true">
      <div className="sheet-map">
        <div className="route">
          <div>
            <span className="dot" /> <b>Stone Town, Forodhani</b>
          </div>
          <span>Paje Beach</span>
        </div>
      </div>
      <div className="sheet-body">
        <h2>Choose your ride</h2>
        {RIDE_TYPES.map((ride) => (
          <div className={ride.id === "bajaji" ? "opt on" : "opt"} key={ride.id}>
            <img src={ride.cutout} alt="" />
            <div>
              <b>{ride.name}</b>
              <small>{ride.wait}</small>
            </div>
            <span className="fare">{formatMoney(ride.sample)}</span>
          </div>
        ))}
        <div className="pin-row" aria-label="Trip PIN 4821">
          {["4", "8", "2", "1"].map((digit) => (
            <span className="keycap" key={digit}>
              {digit}
            </span>
          ))}
        </div>
        <p className="arrival">Ali Hassan · Z 204 KB · arriving in 3 min</p>
      </div>
    </div>
  );
}
