"use client";

import { FormEvent, useEffect, useState } from "react";
import { MOBILE_PROVIDERS } from "@/lib/config";
import { announce, api } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import { field, rows, text, type Row } from "@/lib/records";

export default function WalletPage() {
  const [balance, setBalance] = useState("—");
  const [items, setItems] = useState<Row[]>([]);
  const [amount, setAmount] = useState("10000");
  const [phone, setPhone] = useState("");
  const [provider, setProvider] = useState<string>(MOBILE_PROVIDERS[0].code);
  const [busy, setBusy] = useState(false);

  function load() {
    api.rider.walletBalance().then((wallet) => {
      setBalance(formatMoney(field(wallet, "balance", "available", "amount")));
    }).catch(() => setBalance("—"));
    api.rider.walletTransactions().then((data) => setItems(rows(data, ["transactions", "items", "history"]))).catch(() => setItems([]));
  }

  useEffect(load, []);

  async function topUp(event: FormEvent) {
    event.preventDefault();
    const value = Number(amount);
    if (!value || value < 1) {
      announce("Enter an amount");
      return;
    }
    setBusy(true);
    try {
      await api.rider.topUp(value, "momo", phone);
      announce("Payment request sent. The balance updates after the provider confirms it.");
      load();
    } catch (error) {
      announce(error instanceof Error ? error.message : "Top-up failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cards">
      <section className="card">
        <span className="muted">Current balance</span>
        <p className="stat">{balance}</p>
        <h2>Transactions</h2>
        {items.length === 0 ? <p className="muted">No transactions yet</p> : (
          <div className="list">
            {items.map((item, index) => (
              <div className="line" key={text(item, "id") || index}>
                <span>{text(item, "description", "type", "narration") || "Wallet"}<small style={{ display: "block" }}>{formatDate(text(item, "created_at", "createdAt"))}</small></span>
                <span>{formatMoney(field(item, "amount", "value"))}</span>
              </div>
            ))}
          </div>
        )}
      </section>
      <form className="card form" onSubmit={topUp}>
        <h2>Top up</h2>
        <div className="tabs">
          {["5000", "10000", "20000", "50000"].map((value) => (
            <button key={value} type="button" aria-selected={amount === value} onClick={() => setAmount(value)}>{formatMoney(value)}</button>
          ))}
        </div>
        <label className="field"><span>Amount in TZS</span><input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="numeric" /></label>
        <label className="field">
          <span>Provider</span>
          <select value={provider} onChange={(e) => setProvider(e.target.value)}>
            {MOBILE_PROVIDERS.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}
          </select>
        </label>
        <label className="field"><span>Mobile money phone</span><input value={phone} onChange={(e) => setPhone(e.target.value)} required /></label>
        <p className="help">Provider selected: {provider}. Approve the prompt on that phone.</p>
        <button className="btn btn-primary" disabled={busy}>Confirm top-up</button>
      </form>
    </div>
  );
}
