"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { COUNTRIES } from "@/lib/config";
import { api, getRole, isLoggedIn, saveTokens, announce } from "@/lib/api";
import { buildPhone, isEmail } from "@/lib/format";
import { Mark } from "@/components/mark";
import { ThemeButton } from "@/components/toast";

export function SignIn({ role }: { role: "rider" | "driver" }) {
  const router = useRouter();
  const [mode, setMode] = useState<"phone" | "email">("phone");
  const [code, setCode] = useState("+255");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"details" | "otp">("details");
  const [target, setTarget] = useState("");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const home = role === "rider" ? "/rider/dashboard" : "/driver/dashboard";

  useEffect(() => {
    if (isLoggedIn() && getRole() === role) router.replace(home);
  }, [home, role, router]);

  useEffect(() => {
    if (!wait) return;
    const timer = window.setTimeout(() => setWait((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);

  function readTarget() {
    if (mode === "phone") {
      const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
      if (digits.length < 7) {
        announce("Enter a valid phone number");
        return null;
      }
      return buildPhone(code, phone);
    }
    const next = email.trim().toLowerCase();
    if (!isEmail(next)) {
      announce("Enter a valid email address");
      return null;
    }
    return next;
  }

  async function send(event?: FormEvent) {
    event?.preventDefault();
    const next = step === "otp" ? target : readTarget();
    if (!next) return;
    setBusy(true);
    try {
      if (role === "rider") {
        await api.auth.sendRiderLoginOtp(mode === "phone" ? { phone: next } : { email: next });
      } else {
        await api.auth.sendDriverLoginOtp(mode === "phone" ? { phone: next } : { email: next });
      }
      setTarget(next);
      setStep("otp");
      setWait(60);
      announce(mode === "phone" ? "Code sent by SMS" : "Code sent to your email");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not send the code");
    } finally {
      setBusy(false);
    }
  }

  async function verify(event: FormEvent) {
    event.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      announce("Enter the 6-digit code");
      return;
    }
    setBusy(true);
    try {
      const data =
        role === "rider"
          ? await api.auth.verifyRiderLoginOtp({
              phone: mode === "phone" ? target : undefined,
              email: mode === "email" ? target : undefined,
              code: otp,
            })
          : await api.auth.loginDriver(mode === "phone" ? target : undefined, mode === "email" ? target : undefined, otp);
      saveTokens(data, role);
      router.replace(home);
    } catch (error) {
      announce(error instanceof Error ? error.message : "Verification failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <aside className="auth-aside">
        <Link href="/" className="brand">
          <Mark />
          ZenjiGO
        </Link>
        <div>
          <h2>{role === "rider" ? "A ride starts with a code to your phone" : "Go online after a code to your phone"}</h2>
          <p>
            {role === "rider"
              ? "Sign in, then book a boda, bajaji or taxi. Every trip has a private PIN."
              : "Sign in to see requests, run the trip with the rider’s PIN, and request a payout."}
          </p>
        </div>
        <small>Zanzibar</small>
      </aside>
      <main className="auth-main">
        <div className="panel">
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Link href="/">Back to the website</Link>
            <ThemeButton />
          </div>
          {step === "details" ? (
            <form className="form" onSubmit={send}>
              <h1>{role === "rider" ? "Rider sign in" : "Driver sign in"}</h1>
              <p className="sub">A one-time code. No password.</p>
              <div className="seg">
                <button type="button" aria-pressed={mode === "phone"} onClick={() => setMode("phone")}>
                  Phone
                </button>
                <button type="button" aria-pressed={mode === "email"} onClick={() => setMode("email")}>
                  Email
                </button>
              </div>
              {mode === "phone" ? (
                <label className="field">
                  <span>Phone number</span>
                  <span className="row-2">
                    <select aria-label="Country code" value={code} onChange={(event) => setCode(event.target.value)}>
                      {COUNTRIES.map((country) => (
                        <option key={country.name} value={country.code}>
                          {country.name} {country.code}
                        </option>
                      ))}
                    </select>
                    <input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" autoComplete="tel-national" placeholder="6XX XXX XXX" />
                  </span>
                </label>
              ) : (
                <label className="field">
                  <span>Email</span>
                  <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" />
                </label>
              )}
              <button className="btn btn-primary" disabled={busy} type="submit">
                {mode === "phone" ? "Send code by SMS" : "Send code by email"}
              </button>
              <p className="help">
                {role === "rider" ? <Link href="/rider/register">Create an account</Link> : <Link href="/driver/register">Apply to drive</Link>}
                {" · "}
                {role === "rider" ? <Link href="/driver/login">Driver sign in</Link> : <Link href="/rider/login">Rider sign in</Link>}
              </p>
            </form>
          ) : (
            <form className="form" onSubmit={verify}>
              <h1>Enter your code</h1>
              <p className="sub">Sent to {target}. Do not share it, including with ZenjiGO staff.</p>
              <label className="field">
                <span>6-digit code</span>
                <input value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" />
              </label>
              <button className="btn btn-primary" disabled={busy} type="submit">
                Verify and sign in
              </button>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button className="btn btn-quiet" type="button" disabled={wait > 0 || busy} onClick={() => send()}>
                  {wait > 0 ? `Resend in ${wait}s` : "Resend code"}
                </button>
                <button className="btn btn-quiet" type="button" onClick={() => setStep("details")}>
                  Change {mode}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
