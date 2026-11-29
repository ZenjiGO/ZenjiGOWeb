import type { Metadata } from "next";
import Link from "next/link";
import { ORG_EMAIL, ORG_PHONE } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <article className="wrap wrap-narrow prose" style={{ padding: "48px 0 80px" }}>
      <header className="page-head" style={{ paddingTop: 0 }}>
        <h1>Privacy policy</h1>
        <p className="muted">Last updated: 14 November 2026</p>
      </header>
      <div className="card">
        <p><strong>Controller:</strong> ZenjiGO</p>
        <p><strong>Contact:</strong> <a href={`mailto:${ORG_EMAIL}`}>{ORG_EMAIL}</a> · {ORG_PHONE}</p>
        <p><strong>Location:</strong> Zanzibar, United Republic of Tanzania</p>
        <p>Applies to the ZenjiGO mobile applications (Android and iOS), the website at zenjigo.online, and related services.</p>
      </div>
      <p>ZenjiGO (“we”, “us”, or “our”) operates a ride-hailing and mobility platform that connects riders with drivers offering boda, bajaji, and taxi services across Zanzibar, as well as parcel delivery and selected tour services. This Privacy Policy explains what personal data we collect, how we use it, with whom we share it, and the rights available to you.</p>
      <p>By creating an account, using the ZenjiGO apps or website, or otherwise interacting with our services, you acknowledge that you have read and understood this Policy.</p>

      <h2>1. Information we collect</h2>
      <h3>1.1 Information you provide directly</h3>
      <ul>
        <li><strong>Account and identity data:</strong> Full name, phone number, email address (if provided), profile photo, and preferred language.</li>
        <li><strong>Authentication data:</strong> One-time passwords sent to your phone number for login and verification.</li>
        <li><strong>Driver-specific data:</strong> National ID or passport details, driving licence information, vehicle registration and insurance documents, vehicle photos, and driver photograph.</li>
        <li><strong>Payment information:</strong> Mobile money account details (M-Pesa, Mix by Yas / Tigo, Airtel Money, HaloPesa), bank card tokens processed by payment providers, and wallet transaction history.</li>
        <li><strong>Support communications:</strong> Messages, emails, call recordings where permitted, and feedback you send to support or through in-app chat.</li>
        <li><strong>Ratings and reviews:</strong> Ratings and optional comments you leave about rides or users.</li>
      </ul>
      <h3>1.2 Information collected automatically</h3>
      <ul>
        <li><strong>Location data:</strong> Precise or approximate GPS location while the app is in use, and for drivers while online, to match rides, navigate, track, calculate fares, and support safety. Location is collected only with your device permission.</li>
        <li><strong>Device and technical data:</strong> Device model, operating system, unique device identifiers, IP address, browser type, app version, and crash or performance logs.</li>
        <li><strong>Usage data:</strong> Ride history, search queries, feature interactions, and session information.</li>
        <li><strong>Cookies:</strong> Essential cookies and limited analytics on the website. You can control cookies in your browser.</li>
      </ul>
      <h3>1.3 Information from third parties</h3>
      <ul>
        <li>Payment processors and mobile money providers may confirm transaction status.</li>
        <li>Mapping services such as Google Maps receive coordinates needed to show maps and calculate routes.</li>
        <li>Where the law requires it, we may receive verification results from identity or document-checking partners.</li>
      </ul>

      <h2>2. How we use your information</h2>
      <ul>
        <li>Creating and managing your rider or driver account.</li>
        <li>Matching riders with nearby drivers and facilitating rides, parcels, and tours.</li>
        <li>Calculating fares, processing payments, managing wallets, and issuing receipts.</li>
        <li>Live tracking, estimated arrival, and in-app communication.</li>
        <li>Verifying driver identity and vehicle documents.</li>
        <li>Service notifications by SMS or push: OTP codes, ride status, payment confirmations.</li>
        <li>Support requests and disputes.</li>
        <li>Safety, fraud prevention, and misuse detection.</li>
        <li>Aggregated usage analysis to improve the service.</li>
        <li>Legal compliance and enforcing our terms.</li>
        <li>Limited promotional messages where you have consented or where the law allows. You may opt out.</li>
      </ul>

      <h2>3. Legal bases for processing</h2>
      <ul>
        <li><strong>Contract:</strong> Processing needed to provide the service you request.</li>
        <li><strong>Legitimate interests:</strong> Safety, fraud prevention, service improvement, and platform integrity.</li>
        <li><strong>Consent:</strong> Optional features such as marketing, or location uses beyond the core service. You may withdraw consent.</li>
        <li><strong>Legal obligation:</strong> Where Tanzanian law or another applicable rule requires us to retain or disclose data.</li>
      </ul>

      <h2>4. How we share your information</h2>
      <p>We do not sell your personal data. We share it only in these cases:</p>
      <ul>
        <li><strong>Between riders and drivers:</strong> Name, profile photo if any, pickup and destination, a phone number often masked or via in-app calling, vehicle details, and live location during the active ride.</li>
        <li><strong>Service providers:</strong> Hosting, payments, SMS, mapping, analytics, and support tools, bound to use the data only for that work.</li>
        <li><strong>Legal and safety reasons:</strong> When disclosure is reasonably necessary to comply with law, protect people, or address fraud.</li>
        <li><strong>Business transfers:</strong> In a merger, acquisition, financing, or sale of assets, with confidentiality protections.</li>
      </ul>

      <h2>5. Data retention</h2>
      <p>We keep personal data only as long as needed for the purposes in this policy, including the service, legal duties, disputes, and our agreements.</p>
      <ul>
        <li>Account data: while the account is active, then for a limited period for legal and operational reasons.</li>
        <li>Ride and transaction records: for accounting, tax, disputes, and regulation, typically several years.</li>
        <li>Driver documents: for the driver relationship and a limited period after deactivation.</li>
        <li>Precise location: for the ride and a short operational and safety window. Aggregated statistics may be kept longer.</li>
      </ul>
      <p>When data is no longer required we delete or anonymise it.</p>

      <h2>6. Data security</h2>
      <p>We use technical and organisational measures including encryption in transit (TLS), access controls, OTP authentication, reviews, and staff training. No method of transmission or storage is completely secure.</p>

      <h2>7. Your rights and choices</h2>
      <p>Depending on applicable law, you may access your data, ask for a correction, request deletion subject to legal retention, object to or restrict certain processing, withdraw consent, receive a portable copy, or complain to a data-protection authority.</p>
      <p>Use the app, the <Link href="/delete-account">account or data deletion page</Link>, or <a href={`mailto:${ORG_EMAIL}`}>{ORG_EMAIL}</a>. We respond within a reasonable period and as the law requires.</p>
      <p>You may turn off location in device settings. Matching, tracking, and navigation will not work properly without it. Opt out of promotional messages from the message itself or by contacting support.</p>

      <h2>8. Children’s privacy</h2>
      <p>ZenjiGO is not directed at children under 18. We do not knowingly collect personal information from anyone under 18. Contact us if you believe a child has provided personal data and we will delete it.</p>

      <h2>9. International data transfers</h2>
      <p>Information is primarily processed in Tanzania and may be stored by service providers in other countries. Where we transfer data internationally we take steps consistent with applicable law.</p>

      <h2>10. Third-party services and links</h2>
      <p>Apps and the website may link to third parties or integrate services such as Google Maps. Those services have their own privacy policies.</p>

      <h2>11. Changes to this policy</h2>
      <p>We may update this policy. Material changes are marked by the “Last updated” date and, where appropriate, by an in-app notice or email.</p>

      <h2>12. Contact us</h2>
      <ul>
        <li>Email: <a href={`mailto:${ORG_EMAIL}`}>{ORG_EMAIL}</a></li>
        <li>Phone / WhatsApp: {ORG_PHONE}</li>
        <li>Address: Zanzibar, United Republic of Tanzania</li>
      </ul>
    </article>
  );
}
