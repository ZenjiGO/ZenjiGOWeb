"use client";

import { FormEvent, useEffect, useState } from "react";
import { announce, api } from "@/lib/api";
import { idOf, rows, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export function ChatDesk({ role }: { role: "rider" | "driver" }) {
  const client = role === "rider" ? api.rider : api.driver;
  const [chats, setChats] = useState<Row[]>([]);
  const [current, setCurrent] = useState("");
  const [messages, setMessages] = useState<Row[]>([]);
  const [draft, setDraft] = useState("");

  async function loadChats() {
    const data = await client.conversations();
    const list = rows(data, ["conversations", "chats", "items"]);
    setChats(list);
    return list;
  }

  useEffect(() => {
    loadChats().then((list) => {
      if (list[0]) setCurrent(idOf(list[0]));
    }).catch(() => setChats([]));
  }, [role]);

  useEffect(() => {
    if (!current) return;
    client.messages(current).then((data) => setMessages(rows(data, ["messages", "items"]))).catch(() => setMessages([]));
  }, [current, role]);

  async function send(event: FormEvent) {
    event.preventDefault();
    if (!current || !draft.trim()) return;
    try {
      await client.sendMessage(current, draft.trim());
      setDraft("");
      const data = await client.messages(current);
      setMessages(rows(data, ["messages", "items"]));
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not send");
    }
  }

  async function support() {
    try {
      const opened = (await client.openSupport()) as Row;
      const id = idOf(opened) || idOf((opened.conversation as Row) || opened);
      await loadChats();
      if (id) setCurrent(id);
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not open support");
    }
  }

  return (
    <div className="cards">
      <section className="card">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2>Chats</h2>
          <button className="btn btn-quiet" type="button" onClick={support}>Support</button>
        </div>
        {chats.length === 0 ? <Empty>No chats yet</Empty> : (
          <div className="list">
            {chats.map((chat) => (
              <button className="line" key={idOf(chat)} type="button" onClick={() => setCurrent(idOf(chat))} style={{ width: "100%", background: "transparent", border: 0 }}>
                <span>{text(chat, "title", "name", "subject") || "Conversation"}</span>
                <span className="muted">{idOf(chat) === current ? "Open" : ""}</span>
              </button>
            ))}
          </div>
        )}
      </section>
      <form className="card form" onSubmit={send}>
        <h2>Messages</h2>
        <div className="list" style={{ minHeight: 180 }}>
          {messages.length === 0 ? <Empty>No messages yet</Empty> : messages.map((message, index) => (
            <div className="line" key={text(message, "id") || index}>
              <span>{text(message, "text", "body", "message")}<small style={{ display: "block" }}>{text(message, "senderName", "sender", "from")}</small></span>
            </div>
          ))}
        </div>
        <label className="field"><span>Message</span><input value={draft} onChange={(e) => setDraft(e.target.value)} /></label>
        <button className="btn btn-primary" disabled={!current}>Send</button>
      </form>
    </div>
  );
}
