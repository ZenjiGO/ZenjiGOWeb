"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { COUNTRIES } from "@/lib/config";
import { announce, api } from "@/lib/api";
import { buildPhone, isEmail } from "@/lib/format";
import { Mark } from "@/components/mark";

const steps = ["Personal", "Vehicle", "Documents", "Review"];

export default function DriverRegisterPage() {
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [phoneCode, setPhoneCode] = useState("+255");
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phoneLocal: "",
    email: "",
    nationalId: "",
    homeAddress: "",
    phoneOtp: "",
    emailOtp: "",
    vehicleType: "boda",
    plateNumber: "",
    vehicleColor: "",
    vehicleMake: "",
    vehicleModel: "",
    modelYear: "",
    licenseExpiry: "",
    nationalIdExpiry: "",
    insuranceExpiry: "",
  });
  const [files, setFiles] = useState<Record<string, File | File[] | null>>({
    license: null,
    nationalIdFile: null,
    insurance: null,
    driverPhoto: null,
    vehiclePhotos: null,
  });

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
    if (key === "phoneLocal") setPhoneVerified(false);
    if (key === "email") setEmailVerified(false);
  }

  const phone = buildPhone(phoneCode, form.phoneLocal);

  async function verifyPhone() {
    setBusy(true);
    try {
      await api.auth.verifyDriverPhoneOtp(phone, form.phoneOtp.trim());
      setPhoneVerified(true);
      announce("Phone verified");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Phone code failed");
    } finally {
      setBusy(false);
    }
  }

  async function verifyEmail() {
    setBusy(true);
    try {
      await api.auth.verifyDriverRegistrationOtp(form.email.trim().toLowerCase(), form.emailOtp.trim());
      setEmailVerified(true);
      announce("Email verified");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Email code failed");
    } finally {
      setBusy(false);
    }
  }

  function next() {
    if (step === 0) {
      if (!form.fullName || !isEmail(form.email) || !form.nationalId || !form.homeAddress) {
        announce("Complete your personal details");
        return;
      }
      if (!phoneVerified || !emailVerified) {
        announce("Verify the phone and email codes before continuing");
        return;
      }
    }
    if (step === 1 && (!form.vehicleType || !form.plateNumber)) {
      announce("Add the vehicle type and plate");
      return;
    }
    if (step === 2) {
      if (!files.license || !files.nationalIdFile || !files.insurance || !files.driverPhoto) {
        announce("Upload licence, national ID, insurance and your photo");
        return;
      }
      if (!form.licenseExpiry || !form.nationalIdExpiry || !form.insuranceExpiry) {
        announce("Enter the expiry dates on the documents");
        return;
      }
    }
    setStep((value) => Math.min(3, value + 1));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      await api.driver.register(
        {
          fullName: form.fullName.trim(),
          phone,
          email: form.email.trim(),
          nationalId: form.nationalId.trim(),
          homeAddress: form.homeAddress.trim(),
          vehicleType: form.vehicleType,
          plateNumber: form.plateNumber.trim(),
          vehicleMake: form.vehicleMake.trim(),
          vehicleModel: form.vehicleModel.trim(),
          vehicleColor: form.vehicleColor.trim(),
          modelYear: form.modelYear,
          emailOtpCode: form.emailOtp.trim(),
          phoneOtpCode: form.phoneOtp.trim(),
          expires_license: form.licenseExpiry,
          expires_nationalId: form.nationalIdExpiry,
          expires_insurance: form.insuranceExpiry,
        },
        files,
      );
      setDone(true);
    } catch (error) {
      announce(error instanceof Error ? error.message : "Registration failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth" style={{ gridTemplateColumns: "280px 1fr" }}>
      <aside className="auth-aside">
        <Link href="/" className="brand"><Mark /> ZenjiGO</Link>
        <div>
          <h2>Apply to drive</h2>
          <p>Personal details, the vehicle, then licence, ID, insurance and a photo.</p>
        </div>
      </aside>
      <main className="auth-main">
        <form className="panel form" style={{ width: "min(640px, 100%)" }} onSubmit={submit}>
          <div className="tabs" style={{ marginTop: 0 }}>
            {steps.map((label, index) => (
              <button key={label} type="button" aria-selected={step === index} onClick={() => index < step && setStep(index)}>
                {index + 1}. {label}
              </button>
            ))}
          </div>
          {done ? (
            <div>
              <h1>Application sent</h1>
              <p className="sub">We review the documents and text you when there is a decision.</p>
              <Link className="btn btn-primary" href="/driver/login">Sign in to check status</Link>
            </div>
          ) : null}
          {!done && step === 0 ? (
            <>
              <h1>Personal details</h1>
              <label className="field"><span>Full name</span><input value={form.fullName} onChange={(e) => set("fullName", e.target.value)} required /></label>
              <label className="field">
                <span>Phone</span>
                <span className="row-2">
                  <select value={phoneCode} onChange={(e) => setPhoneCode(e.target.value)}>
                    {COUNTRIES.map((country) => <option key={country.name} value={country.code}>{country.code}</option>)}
                  </select>
                  <input value={form.phoneLocal} onChange={(e) => set("phoneLocal", e.target.value)} placeholder="6XX XXX XXX" required />
                </span>
              </label>
              <div className="grid-2">
                <label className="field"><span>SMS code</span><input value={form.phoneOtp} onChange={(e) => set("phoneOtp", e.target.value)} inputMode="numeric" /></label>
                <div className="hero-actions">
                  <button className="btn btn-secondary" type="button" disabled={busy} onClick={() => api.auth.sendDriverPhoneOtp(phone).then(() => announce("Code sent by SMS")).catch((error) => announce(error instanceof Error ? error.message : "Request failed"))}>Send SMS code</button>
                  <button className="btn btn-secondary" type="button" disabled={busy} onClick={verifyPhone}>Verify phone</button>
                </div>
              </div>
              <label className="field"><span>Email</span><input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} required /></label>
              <div className="grid-2">
                <label className="field"><span>Email code</span><input value={form.emailOtp} onChange={(e) => set("emailOtp", e.target.value)} /></label>
                <div className="hero-actions">
                  <button className="btn btn-secondary" type="button" disabled={busy} onClick={() => api.auth.sendDriverRegistrationOtp(form.email.trim().toLowerCase()).then(() => announce("Code sent to email")).catch((error) => announce(error instanceof Error ? error.message : "Request failed"))}>Send email code</button>
                  <button className="btn btn-secondary" type="button" disabled={busy} onClick={verifyEmail}>Verify email</button>
                </div>
              </div>
              <label className="field"><span>National ID number</span><input value={form.nationalId} onChange={(e) => set("nationalId", e.target.value)} required /></label>
              <label className="field"><span>Home address</span><input value={form.homeAddress} onChange={(e) => set("homeAddress", e.target.value)} required /></label>
              <p className="help">{phoneVerified ? "Phone verified" : "Phone not verified"} · {emailVerified ? "Email verified" : "Email not verified"}</p>
            </>
          ) : null}
          {!done && step === 1 ? (
            <>
              <h1>Vehicle</h1>
              <label className="field">
                <span>Type</span>
                <select value={form.vehicleType} onChange={(e) => set("vehicleType", e.target.value)}>
                  <option value="boda">Boda</option>
                  <option value="bajaji">Bajaji</option>
                  <option value="taxi">Taxi</option>
                </select>
              </label>
              <label className="field"><span>Plate number</span><input value={form.plateNumber} onChange={(e) => set("plateNumber", e.target.value)} required /></label>
              <div className="grid-2">
                <label className="field"><span>Make</span><input value={form.vehicleMake} onChange={(e) => set("vehicleMake", e.target.value)} /></label>
                <label className="field"><span>Model</span><input value={form.vehicleModel} onChange={(e) => set("vehicleModel", e.target.value)} /></label>
                <label className="field"><span>Colour</span><input value={form.vehicleColor} onChange={(e) => set("vehicleColor", e.target.value)} /></label>
                <label className="field"><span>Year</span><input value={form.modelYear} onChange={(e) => set("modelYear", e.target.value)} inputMode="numeric" /></label>
              </div>
            </>
          ) : null}
          {!done && step === 2 ? (
            <>
              <h1>Documents</h1>
              <p className="help">JPG, PNG, WEBP or PDF. Expiry dates must be in the future, as printed on the document.</p>
              <label className="field"><span>Driving licence</span><input type="file" accept="image/*,.pdf" onChange={(e) => setFiles((f) => ({ ...f, license: e.target.files?.[0] || null }))} /></label>
              <label className="field"><span>Licence expiry</span><input type="date" value={form.licenseExpiry} onChange={(e) => set("licenseExpiry", e.target.value)} /></label>
              <label className="field"><span>National ID</span><input type="file" accept="image/*,.pdf" multiple onChange={(e) => setFiles((f) => ({ ...f, nationalIdFile: Array.from(e.target.files || []) }))} /></label>
              <label className="field"><span>National ID expiry</span><input type="date" value={form.nationalIdExpiry} onChange={(e) => set("nationalIdExpiry", e.target.value)} /></label>
              <label className="field"><span>Insurance</span><input type="file" accept="image/*,.pdf" onChange={(e) => setFiles((f) => ({ ...f, insurance: e.target.files?.[0] || null }))} /></label>
              <label className="field"><span>Insurance expiry</span><input type="date" value={form.insuranceExpiry} onChange={(e) => set("insuranceExpiry", e.target.value)} /></label>
              <label className="field"><span>Your photo</span><input type="file" accept="image/*" onChange={(e) => setFiles((f) => ({ ...f, driverPhoto: e.target.files?.[0] || null }))} /></label>
              <label className="field"><span>Vehicle photos</span><input type="file" accept="image/*" multiple onChange={(e) => setFiles((f) => ({ ...f, vehiclePhotos: Array.from(e.target.files || []).slice(0, 5) }))} /></label>
            </>
          ) : null}
          {!done && step === 3 ? (
            <>
              <h1>Review</h1>
              <div className="list">
                {[
                  ["Name", form.fullName],
                  ["Phone", phone],
                  ["Email", form.email],
                  ["Vehicle", form.vehicleType],
                  ["Plate", form.plateNumber],
                  ["Licence expiry", form.licenseExpiry],
                  ["ID expiry", form.nationalIdExpiry],
                  ["Insurance expiry", form.insuranceExpiry],
                ].map(([label, value]) => (
                  <div className="line" key={label}><span>{label}</span><b>{value || "—"}</b></div>
                ))}
              </div>
              <button className="btn btn-primary" disabled={busy}>Submit application</button>
            </>
          ) : null}
          {!done && step < 3 ? (
            <div className="hero-actions">
              <button className="btn btn-secondary" type="button" disabled={step === 0} onClick={() => setStep((value) => value - 1)}>Back</button>
              <button className="btn btn-primary" type="button" onClick={next}>Continue</button>
            </div>
          ) : null}
          <p className="help"><Link href="/driver/login">Driver sign in</Link></p>
        </form>
      </main>
    </div>
  );
}
