"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { field, rows, text, type Row } from "@/lib/records";

export type PlaceValue = { address: string; lat?: number; lng?: number };

function readPoint(detail: unknown): { lat?: number; lng?: number } {
  if (!detail || typeof detail !== "object") return {};
  const row = detail as Row;
  const geometry = row.geometry && typeof row.geometry === "object" ? (row.geometry as Row) : undefined;
  const location =
    (row.location && typeof row.location === "object" ? (row.location as Row) : undefined) ||
    (geometry?.location && typeof geometry.location === "object" ? (geometry.location as Row) : undefined) ||
    row;
  const lat = Number(field(location, "lat", "latitude"));
  const lng = Number(field(location, "lng", "longitude"));
  return {
    lat: Number.isFinite(lat) ? lat : undefined,
    lng: Number.isFinite(lng) ? lng : undefined,
  };
}

export function PlaceField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: PlaceValue;
  onChange: (next: PlaceValue) => void;
}) {
  const [options, setOptions] = useState<Array<{ label: string; id: string }>>([]);

  useEffect(() => {
    const query = value.address.trim();
    if (query.length < 3 || value.lat != null) {
      setOptions([]);
      return;
    }
    const timer = window.setTimeout(async () => {
      try {
        const data = await api.driver.placesAutocomplete(query);
        setOptions(
          rows(data, ["predictions", "suggestions", "results", "places"])
            .map((item) => ({
              label: text(item, "description", "label", "name", "address", "text"),
              id: text(item, "place_id", "placeId", "id"),
            }))
            .filter((item) => item.label)
            .slice(0, 6),
        );
      } catch {
        setOptions([]);
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [value.address, value.lat]);

  async function choose(option: { label: string; id: string }) {
    let point: PlaceValue = { address: option.label };
    if (option.id) {
      try {
        point = { address: option.label, ...readPoint(await api.driver.placeDetails(option.id)) };
      } catch {
        point = { address: option.label };
      }
    }
    setOptions([]);
    onChange(point);
  }

  return (
    <label className="field suggest">
      <span>{label}</span>
      <input
        value={value.address}
        autoComplete="off"
        onChange={(event) => onChange({ address: event.target.value })}
      />
      {options.length ? (
        <ul>
          {options.map((option) => (
            <li key={option.id || option.label}>
              <button type="button" onClick={() => choose(option)}>
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </label>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="muted">{children}</p>;
}
