"use client";

import { useEffect, useState } from "react";
import { announce, api, setUser } from "@/lib/api";
import { text, type Row } from "@/lib/records";

export default function DriverProfilePage() {
  const [me, setMe] = useState<Row | null>(null);

  useEffect(() => {
    api.driver.me().then((data) => {
      setMe(data as Row);
      setUser(data);
    }).catch((error) => announce(error instanceof Error ? error.message : "Request failed"));
  }, []);

  async function photo(file?: File) {
    if (!file) return;
    try {
      await api.driver.updateProfilePhoto(file);
      announce("Photo updated");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not upload the photo");
    }
  }

  return (
    <section className="card" style={{ maxWidth: 640 }}>
      <h2>{text(me, "fullName", "full_name") || "Driver"}</h2>
      <div className="list">
        {[
          ["Phone", text(me, "phone")],
          ["Email", text(me, "email")],
          ["Vehicle", text(me, "vehicleType", "vehicle_type")],
          ["Plate", text(me, "plateNumber", "plate_number", "plate")],
          ["Status", text(me, "status", "applicationStatus")],
        ].map(([label, value]) => (
          <div className="line" key={label}><span>{label}</span><span>{value || "—"}</span></div>
        ))}
      </div>
      <label className="field" style={{ marginTop: 16 }}><span>Profile photo</span><input type="file" accept="image/*" onChange={(e) => photo(e.target.files?.[0])} /></label>
      <p className="help">Changes to licence, plate or phone are requested from the driver app so support can review them.</p>
    </section>
  );
}
