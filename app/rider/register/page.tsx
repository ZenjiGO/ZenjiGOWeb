"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { COUNTRIES } from "@/lib/config";
import { announce, api, saveTokens } from "@/lib/api";
import { buildPhone, isEmail } from "@/lib/format";
import { PlaceField, type PlaceValue } from "@/components/portal/place-field";
import { Mark } from "@/components/mark";

export default function RiderRegisterPage() {
  const router = useRouter();
  const [code, setCode] = useState("+255");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [island, setIsland] = useState("");
  const [region, setRegion] = useState<PlaceValue>({ address: "" });
  const [step, setStep] = useState<"details" | "otp">("details");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const built = buildPhone(code, phone);

  useEffect(() => {
    if (!wait) return;
    const timer = window.setTimeout(() => setWait((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);

  async function send(event?: FormEvent) {
    event?.preventDefault();
    if (!fullName.trim() || phone.replace(/\D/g, "").replace(/^0+/, "").length < 7) {
      announce("Enter your full name and a valid phone number");
      return;
    }
    if (!isEmail(email.trim())) {
      announce("Enter a valid email address");
      return;
    }
    if (!island.trim() || !region.address.trim()) {
      announce("Enter your island and region");
      return;
    }
    setBusy(true);
    try {
      await api.auth.sendRiderOtp(built, email.trim().toLowerCase());
      setStep("otp");
      setWait(60);
      announce("Verification code sent");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not send the code");
    } finally {
      setBusy(false);
    }
  }

  async function verify(event: FormEvent) {
    event.preventDefault();
    if (!/^\d{4,8}$/.test(otp.trim())) {
      announce("Enter the verification code");
      return;
    }
    setBusy(true);
    try {
      const data = await api.auth.verifyRiderOtp(built, email.trim().toLowerCase(), otp.trim(), {
        fullName: fullName.trim(),
        island: island.trim(),
        region: region.address.trim(),
      });
      saveTokens(data, "rider");
      if (region.address.trim()) {
        try {
          await api.rider.createSavedLocation({
            label: "Home",
            address: region.address.trim(),
            lat: region.lat,
            lng: region.lng,
            region: region.address.trim(),
            island: island.trim(),
          });
        } catch {
          /* home pin is best-effort */
        }
      }
      router.replace("/rider/dashboard");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Verification failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <aside className="auth-aside">
        <Link href="/" className="brand"><Mark /> ZenjiGO</Link>
        <div>
          <h2>Same steps as the rider app</h2>
          <p>Name, phone, email, island and area. We text a code, then you can book.</p>
        </div>
      </aside>
      <main className="auth-main">
        <div className="panel">
          {step === "details" ? (
            <form className="form" onSubmit={send}>
              <h1>Create a rider account</h1>
              <label className="field"><span>Full name</span><input value={fullName} onChange={(e) => setFullName(e.target.value)} required /></label>
              <label className="field">
                <span>Phone number</span>
                <span className="row-2">
                  <select value={code} onChange={(e) => setCode(e.target.value)} aria-label="Country code">
                    {COUNTRIES.map((country) => <option key={country.name} value={country.code}>{country.code}</option>)}
                  </select>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="6XX XXX XXX" required />
                </span>
              </label>
              <label className="field"><span>Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
              <label className="field"><span>Island</span><input value={island} onChange={(e) => setIsland(e.target.value)} placeholder="Unguja, Pemba" required /></label>
              <PlaceField label="Region / area" value={region} onChange={setRegion} />
              <button className="btn btn-primary" disabled={busy}>Send code</button>
              <p className="help"><Link href="/rider/login">Already have an account</Link></p>
            </form>
          ) : (
            <form className="form" onSubmit={verify}>
              <h1>Enter the code</h1>
              <p className="sub">Sent for {built}</p>
              <label className="field"><span>Verification code</span><input value={otp} onChange={(e) => setOtp(e.target.value)} inputMode="numeric" autoComplete="one-time-code" /></label>
              <button className="btn btn-primary" disabled={busy}>Verify and continue</button>
              <button className="btn btn-quiet" type="button" disabled={wait > 0} onClick={() => send()}>{wait ? `Resend in ${wait}s` : "Resend code"}</button>
              <button className="btn btn-quiet" type="button" onClick={() => setStep("details")}>Change details</button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
