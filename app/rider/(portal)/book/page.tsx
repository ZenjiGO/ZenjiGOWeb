"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { PAYMENTS, RIDE_TYPES } from "@/lib/config";
import { ApiError, announce, api } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import { field, idOf, text, type Row } from "@/lib/records";
import { PlaceField, type PlaceValue } from "@/components/portal/place-field";

function BookForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initial = params.get("type") || "bajaji";
  const [type, setType] = useState(RIDE_TYPES.some((ride) => ride.id === initial) ? initial : "bajaji");
  const [pickup, setPickup] = useState<PlaceValue>({ address: "" });
  const [dest, setDest] = useState<PlaceValue>({ address: "" });
  const [payment, setPayment] = useState("cash");
  const [friend, setFriend] = useState(false);
  const [friendName, setFriendName] = useState("");
  const [friendPhone, setFriendPhone] = useState("");
  const [friendNote, setFriendNote] = useState("");
  const [promo, setPromo] = useState("");
  const [quote, setQuote] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem("zenjigo_pending_promo") || "null") as { code?: string } | null;
      if (saved?.code) setPromo(saved.code);
    } catch {
      /* ignore a bad stored code */
    }
  }, []);

  function coords() {
    if (pickup.lat == null || pickup.lng == null || dest.lat == null || dest.lng == null) return null;
    return {
      rideType: type,
      pickupLat: pickup.lat,
      pickupLng: pickup.lng,
      destinationLat: dest.lat,
      destinationLng: dest.lng,
    };
  }

  async function getQuote() {
    const body = coords();
    if (!pickup.address || !dest.address || !body) {
      announce("Choose pickup and destination from the suggestions so the map point is set");
      return;
    }
    setBusy(true);
    try {
      setQuote((await api.rider.quote(body)) as Row);
    } catch (error) {
      announce(error instanceof Error ? error.message : "Quote failed");
    } finally {
      setBusy(false);
    }
  }

  async function book() {
    const body = coords();
    if (!body) {
      announce("Choose pickup and destination first");
      return;
    }
    if (friend && friendPhone.replace(/\D/g, "").length < 9) {
      announce("Enter your friend’s phone number so the driver can reach them");
      return;
    }
    setBusy(true);
    try {
      const ride = (await api.rider.createRide({
        ...body,
        pickupAddress: pickup.address,
        destinationAddress: dest.address,
        paymentMethod: payment,
        ...(promo ? { promoCode: promo } : {}),
        ...(friend
          ? { bookedForOther: true, passengerName: friendName, passengerPhone: friendPhone, passengerNote: friendNote }
          : {}),
      })) as Row;
      const id = idOf(ride);
      router.push(id ? `/rider/ride?id=${id}` : "/rider/history");
    } catch (error) {
      if (error instanceof ApiError && error.code === "ACTIVE_RIDE_EXISTS" && error.details?.rideId) {
        announce("You already have a ride in progress");
        router.push(`/rider/ride?id=${error.details.rideId}`);
        return;
      }
      announce(error instanceof Error ? error.message : "Booking failed");
    } finally {
      setBusy(false);
    }
  }

  function here() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setPickup({ address: "Current location", lat: pos.coords.latitude, lng: pos.coords.longitude });
    });
  }

  const fare = quote ? field(quote, "fare", "estimatedFare", "total", "amount") : null;

  return (
    <div className="cards">
      <form className="card form" onSubmit={(event) => { event.preventDefault(); quote ? book() : getQuote(); }}>
        <PlaceField label="Pickup" value={pickup} onChange={setPickup} />
        <button className="btn btn-quiet" type="button" onClick={here}>Use my location</button>
        <PlaceField label="Destination" value={dest} onChange={setDest} />
        <div className="types">
          {RIDE_TYPES.map((ride) => (
            <button key={ride.id} type="button" className={type === ride.id ? "opt on" : "opt"} onClick={() => { setType(ride.id); setQuote(null); }} style={{ display: "grid" }}>
              <img src={ride.cutout} alt="" />
              <b>{ride.name}</b>
            </button>
          ))}
        </div>
        <label className="field">
          <span>Payment</span>
          <select value={payment} onChange={(event) => setPayment(event.target.value)}>
            {PAYMENTS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <label className="switch"><input type="checkbox" checked={friend} onChange={(event) => setFriend(event.target.checked)} /> Book for a friend</label>
        {friend ? (
          <>
            <label className="field"><span>Their name</span><input value={friendName} onChange={(e) => setFriendName(e.target.value)} /></label>
            <label className="field"><span>Their phone</span><input value={friendPhone} onChange={(e) => setFriendPhone(e.target.value)} /></label>
            <label className="field"><span>Note for the driver</span><input value={friendNote} onChange={(e) => setFriendNote(e.target.value)} placeholder="Blue gate, red shirt" /></label>
          </>
        ) : null}
        <label className="field"><span>Promo code</span><input value={promo} onChange={(e) => setPromo(e.target.value)} /></label>
        <button className="btn btn-primary" disabled={busy} type="submit">{quote ? "Request ride" : "Get fare"}</button>
      </form>
      <aside className="card">
        <h2>Fare</h2>
        {quote ? (
          <>
            <p className="stat">{formatMoney(fare)}</p>
            <p className="muted">
              {text(quote, "distanceKm", "distance_km") ? `${text(quote, "distanceKm", "distance_km")} km` : ""}
              {text(quote, "durationMin", "duration_min") ? ` · ${text(quote, "durationMin", "duration_min")} min` : ""}
            </p>
            <div className="pin-row" aria-hidden="true">
              {["·", "·", "·", "·"].map((mark, index) => <span className="keycap" key={index}>{mark}</span>)}
            </div>
            <p className="help">The trip PIN arrives by SMS after a driver accepts.</p>
          </>
        ) : (
          <p className="muted">The fare is calculated from distance and time, and shown before you request the ride.</p>
        )}
      </aside>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<p className="muted">Loading</p>}>
      <BookForm />
    </Suspense>
  );
}
