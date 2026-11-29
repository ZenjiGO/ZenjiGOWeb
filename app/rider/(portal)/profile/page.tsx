"use client";

import { FormEvent, useEffect, useState } from "react";
import { announce, api, setUser } from "@/lib/api";
import { text, type Row } from "@/lib/records";

export default function RiderProfilePage() {
  const [me, setMe] = useState<Row | null>(null);
  const [name, setName] = useState("");

  useEffect(() => {
    api.rider.me().then((data) => {
      const row = data as Row;
      setMe(row);
      setUser(row);
      setName(text(row, "fullName", "full_name", "name"));
    }).catch((error) => announce(error instanceof Error ? error.message : "Could not load profile"));
  }, []);

  async function save(event: FormEvent) {
    event.preventDefault();
    try {
      const updated = await api.rider.updateMe({ fullName: name });
      setMe(updated as Row);
      announce("Profile saved");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not save");
    }
  }

  async function photo(file?: File) {
    if (!file) return;
    try {
      const url = await api.rider.uploadPhoto(file);
      await api.rider.updateMe({ photoUrl: url, profilePhoto: url });
      announce("Photo updated");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not upload the photo");
    }
  }

  return (
    <form className="card form" style={{ maxWidth: 520 }} onSubmit={save}>
      <h2>Profile</h2>
      <p className="muted">{text(me, "phone")} · {text(me, "email")}</p>
      <label className="field"><span>Full name</span><input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <label className="field"><span>Photo</span><input type="file" accept="image/*" onChange={(e) => photo(e.target.files?.[0])} /></label>
      <p className="help">Phone and email changes use a verification code in the mobile app. This page updates your name and photo.</p>
      <button className="btn btn-primary">Save changes</button>
    </form>
  );
}
