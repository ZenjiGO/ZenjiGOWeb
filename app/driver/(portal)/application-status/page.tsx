"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { text, type Row } from "@/lib/records";

export default function ApplicationStatusPage() {
  const [status, setStatus] = useState<Row | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.driver.applicationStatus().then((data) => setStatus(data as Row)).catch((err) => setError(err instanceof Error ? err.message : "Sign in as a driver to see this"));
  }, []);

  return (
    <section className="card" style={{ maxWidth: 560 }}>
      <h2>Application</h2>
      {error ? <p className="error">{error}</p> : null}
      {status ? (
        <div className="list">
          <div className="line"><span>Status</span><span>{text(status, "status", "applicationStatus", "state") || "Received"}</span></div>
          <div className="line"><span>Note</span><span>{text(status, "message", "note", "reason") || "We will text you when it is reviewed."}</span></div>
        </div>
      ) : !error ? <p className="muted">Loading</p> : null}
    </section>
  );
}
