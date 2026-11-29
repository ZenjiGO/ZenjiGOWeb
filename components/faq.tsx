"use client";

import { useState } from "react";

const groups = [
  {
    id: "riders",
    label: "Riders",
    items: [
      ["How do I sign up as a rider?", "Create an account with your name, phone number and email. We send a 6-digit code by SMS to verify your phone, and you can start booking straight away."],
      ["Which vehicles can I book?", "Boda for speed through traffic, bajaji for two or three passengers and shopping, and taxi for airport transfers, groups and longer trips. You see the fare for each before you book."],
      ["What determines my fare?", "Your fare is calculated from distance and time and shown before you confirm. Promo codes are applied at checkout."],
      ["Can I book a ride for someone else?", "Yes. Turn on Book for a friend, add their name, phone number and a note for the driver. They ride. You book, pay and can cancel."],
      ["How do I save my favourite places?", "Open Saved places to store home, work and favourites, then pick them in one tap when booking."],
    ],
  },
  {
    id: "drivers",
    label: "Drivers",
    items: [
      ["How do I become a driver?", "Register on the website or driver app, verify your phone and email, upload your licence, national ID, insurance and photo. We notify you by SMS once the application is reviewed."],
      ["When can I get paid?", "Any day. As long as your ZenjiGO commission has been paid, you can request a payout from Earnings at any time."],
      ["How do I receive my payout?", "Send money to mobile money or a bank account. Each request is listed under payout history."],
      ["How does commission work?", "ZenjiGO takes a commission on completed trips. Pay it by mobile money, or turn on Autopay so it is settled automatically."],
      ["Can I choose my working hours?", "Go online when you are ready to earn and offline when you are done."],
    ],
  },
  {
    id: "parcels",
    label: "Parcels and tours",
    items: [
      ["How do I send a parcel?", "Open Send a parcel, enter pickup and delivery, describe what you are sending, add the receiver’s phone, set the weight and choose the pickup date and time."],
      ["What if my goods are damaged or lost?", "Contact support through in-app chat or at +255 676 891 227 with your parcel details. We follow up with you and the driver."],
      ["Can the receiver track the parcel?", "You follow the parcel in the app and by SMS. Add the receiver’s name and phone so the driver can reach them on arrival."],
      ["How do I book a tour?", "Open Tours, choose a package, pick the date and time in East Africa Time, add your pickup and number of guests, then confirm. The booking code is saved under My tour bookings."],
    ],
  },
  {
    id: "pay",
    label: "Payments and safety",
    items: [
      ["How can I pay?", "Cash, mobile money (M-Pesa, Mix by Yas, Airtel Money, HaloPesa), card or your ZenjiGO wallet, depending on what is available for the trip."],
      ["How do I top up my wallet?", "Open ZenjiGO wallet, choose an amount, and pay with mobile money or card."],
      ["What is the trip PIN?", "Each ride has a private 4-digit PIN sent by SMS and shown in the app. Give it to your driver at pickup so the trip can start."],
      ["I did not receive my SMS code", "Wait a few seconds, then tap Resend code. Check the number and the signal. If it still does not arrive, contact support."],
      ["How do I contact support?", "Chat in the app, call or WhatsApp +255 676 891 227, or email support@zenjigo.online."],
    ],
  },
] as const;

export function Faq() {
  const [group, setGroup] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const current = groups[group];

  return (
    <div>
      <div className="tabs" role="tablist">
        {groups.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === group}
            onClick={() => {
              setGroup(index);
              setOpen(0);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div>
        {current.items.map(([q, a], index) => (
          <div className="acc" key={q}>
            <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
              {q}
              <span aria-hidden="true">{open === index ? "–" : "+"}</span>
            </button>
            {open === index ? <p>{a}</p> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
