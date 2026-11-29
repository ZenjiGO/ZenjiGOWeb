import type { Metadata } from "next";
import Link from "next/link";
import { ORG_EMAIL, ORG_PHONE, ORG_PHONE_TEL } from "@/lib/config";
import { DeleteForm } from "./form";

export const metadata: Metadata = { title: "Delete account" };

export default function DeleteAccountPage() {
  return (
    <>
      <header className="wrap page-head">
        <h1>Request account or data deletion</h1>
        <p className="lede">Ask ZenjiGO to delete a rider or driver account and the personal data that goes with it, even if the app is no longer installed.</p>
      </header>
      <section className="section">
        <div className="wrap wrap-narrow" style={{ display: "grid", gap: 24 }}>
          <p>You do not need to sign in or reinstall the app. The form opens your email to {ORG_EMAIL}. Support verifies the request before anything is deleted. This page does not delete records by itself.</p>
          <DeleteForm />
          <div className="prose">
            <h2>What happens next</h2>
            <ol>
              <li>The email goes to ZenjiGO Support.</li>
              <li>We may contact you to confirm you control the account.</li>
              <li>We delete the account and the personal data that can be deleted, or only the data you name.</li>
              <li>We tell you if something must be kept for law, accounting, safety, fraud prevention, a dispute, or a regulator.</li>
            </ol>
            <p>Some transaction records may be kept for the periods in the <Link href="/privacy">privacy policy</Link>. Data that is no longer required is deleted or anonymised.</p>
            <h2>Need help</h2>
            <p>Email <a href={`mailto:${ORG_EMAIL}`}>{ORG_EMAIL}</a></p>
            <p>Phone / WhatsApp <a href={`tel:${ORG_PHONE_TEL}`}>{ORG_PHONE}</a></p>
            <p>Zanzibar, United Republic of Tanzania</p>
          </div>
        </div>
      </section>
    </>
  );
}
