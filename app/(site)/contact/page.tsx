import type { Metadata } from "next";
import { ORG_EMAIL, ORG_INSTAGRAM, ORG_PHONE, ORG_PHONE_TEL } from "@/lib/config";
import { ContactForm } from "./form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <header className="wrap page-head">
        <h1>Contact</h1>
        <p className="lede">Questions, a trip that needs a look, or a partnership. Write or call.</p>
      </header>
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="steps">
            <div className="step"><em>Call</em><div><h3>Phone / WhatsApp</h3><p><a href={`tel:${ORG_PHONE_TEL}`}>{ORG_PHONE}</a></p></div></div>
            <div className="step"><em>Mail</em><div><h3>Email</h3><p><a href={`mailto:${ORG_EMAIL}`}>{ORG_EMAIL}</a></p></div></div>
            <div className="step"><em>IG</em><div><h3>Instagram</h3><p><a href={ORG_INSTAGRAM}>@zenjigo</a></p></div></div>
            <div className="step"><em>Place</em><div><h3>Location</h3><p>Zanzibar, Tanzania</p></div></div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
