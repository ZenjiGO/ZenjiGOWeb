"use client";

import { FormEvent, useEffect, useState } from "react";
import { announce, api } from "@/lib/api";
import { idOf, rows, text, type Row } from "@/lib/records";
import { PlaceField, type PlaceValue, Empty } from "@/components/portal/place-field";

export default function SavedPage() {
  const [items, setItems] = useState<Row[] | null>(null);
  const [label, setLabel] = useState("Home");
  const [place, setPlace] = useState<PlaceValue>({ address: "" });

  function load() {
    api.rider.savedLocations().then((data) => setItems(rows(data, ["locations", "savedLocations", "items"]))).catch(() => setItems([]));
  }
  useEffect(load, []);

  async function add(event: FormEvent) {
    event.preventDefault();
    try {
      await api.rider.createSavedLocation({ label, address: place.address, lat: place.lat, lng: place.lng });
      setPlace({ address: "" });
      load();
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not save that place");
    }
  }

  return (
    <div className="cards">
      <section className="card">
        <h2>Saved places</h2>
        {!items ? <p className="muted">Loading</p> : items.length === 0 ? <Empty>No saved places</Empty> : (
          <div className="list">
            {items.map((item) => (
              <div className="line" key={idOf(item)}>
                <span>{text(item, "label")}<small style={{ display: "block" }}>{text(item, "address")}</small></span>
                <button className="btn btn-quiet" type="button" onClick={() => api.rider.deleteSavedLocation(idOf(item)).then(load)}>Remove</button>
              </div>
            ))}
          </div>
        )}
      </section>
      <form className="card form" onSubmit={add}>
        <h2>Add a place</h2>
        <label className="field">
          <span>Label</span>
          <select value={label} onChange={(e) => setLabel(e.target.value)}>
            <option>Home</option>
            <option>Work</option>
            <option>Other</option>
          </select>
        </label>
        <PlaceField label="Address" value={place} onChange={setPlace} />
        <button className="btn btn-primary">Save place</button>
      </form>
    </div>
  );
}
