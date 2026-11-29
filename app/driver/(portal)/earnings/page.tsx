"use client";

import { FormEvent, useEffect, useState } from "react";
import { announce, api } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import { field, rows, text, type Row } from "@/lib/records";

export default function EarningsPage() {
  const [finance, setFinance] = useState<Row | null>(null);
  const [days, setDays] = useState<Row[]>([]);
  const [payouts, setPayouts] = useState<Row[]>([]);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("momo");
  const [account, setAccount] = useState("");
  const [holder, setHolder] = useState("");

  function load() {
    api.driver.finance().then((data) => setFinance(data as Row)).catch(() => setFinance(null));
    api.driver.earnings().then((data) => setDays(rows(data, ["days", "daily", "items", "earnings"]))).catch(() => setDays([]));
    api.driver.payouts().then((data) => setPayouts(data ? rows(data, ["payouts", "items", "history"]) : [])).catch(() => setPayouts([]));
  }
  useEffect(load, []);

  async function payout(event: FormEvent) {
    event.preventDefault();
    try {
      await api.driver.payout(Number(amount), method, method === "bank" ? { bankName: account, accountName: holder } : { phone: account });
      announce("Payout requested");
      load();
    } catch (error) {
      announce(error instanceof Error ? error.message : "Payout failed");
    }
  }

  return (
    <div className="cards">
      <section className="card">
        <span className="muted">Withdrawable</span>
        <p className="stat">{formatMoney(field(finance, "balance", "withdrawable", "available", "walletBalance"))}</p>
        <p className="help">Commission due {formatMoney(field(finance, "commissionDue", "commission_due", "due"))}</p>
        <button className="btn btn-secondary" type="button" onClick={() => api.driver.settle().then(() => announce("Settlement started")).catch((error) => announce(error instanceof Error ? error.message : "Request failed"))}>Settle commission</button>
        <h2 style={{ marginTop: 20 }}>By day</h2>
        {days.length === 0 ? <p className="muted">No earnings rows yet</p> : (
          <div className="list">
            {days.map((day, index) => (
              <div className="line" key={text(day, "date") || index}>
                <span>{text(day, "date", "day")}</span>
                <span>{formatMoney(field(day, "amount", "earnings", "total"))}</span>
              </div>
            ))}
          </div>
        )}
      </section>
      <div className="form">
        <form className="card form" onSubmit={payout}>
          <h2>Request a payout</h2>
          <label className="field"><span>Amount</span><input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="numeric" required /></label>
          <label className="field">
            <span>Send to</span>
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option value="momo">Mobile money</option>
              <option value="bank">Bank account</option>
            </select>
          </label>
          <label className="field"><span>{method === "bank" ? "Bank name" : "Mobile money number"}</span><input value={account} onChange={(e) => setAccount(e.target.value)} required /></label>
          {method === "bank" ? <label className="field"><span>Account holder</span><input value={holder} onChange={(e) => setHolder(e.target.value)} /></label> : null}
          <button className="btn btn-primary">Request payout</button>
        </form>
        <section className="card">
          <h2>Payout history</h2>
          {payouts.length === 0 ? <p className="muted">No payout requests yet</p> : payouts.map((item, index) => (
            <div className="line" key={index}><span>{formatMoney(field(item, "amount"))}</span><span>{text(item, "status")}</span></div>
          ))}
        </section>
      </div>
    </div>
  );
}
