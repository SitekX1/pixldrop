"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function KontaktForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/kontakt-notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok !== true) throw new Error("send failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="shop-alert" role="status">
        <h3>Angekommen! 📬</h3>
        <p>Danke für deine Nachricht — wir melden uns per E-Mail bei dir.</p>
      </div>
    );
  }

  return (
    <form className="kontakt-form" onSubmit={handleSubmit}>
      <label className="shop-field">Dein Name<input className="shop-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>

      <label className="shop-field">Deine E-Mail-Adresse<input className="shop-input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="damit wir dir antworten können"
          required
        />
      </label>

      <label className="shop-field">Deine Nachricht<textarea className="shop-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          required
        />
      </label>

      <p className="muted" style={{ fontSize: "0.875rem", margin: 0 }}>
        Hinweise zur Verarbeitung deiner Angaben findest du in der{" "}
        <Link href="/datenschutz#kontaktformular">Datenschutzerklärung, Abschnitt 5</Link>.
      </p>

      <button
        type="submit"
        className="shop-btn"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Wird gesendet…" : "Nachricht senden"}
      </button>

      {status === "error" && (
        <p className="shop-alert" role="alert">
          Hat leider nicht geklappt — schreib uns in der Zwischenzeit gern direkt an{" "}
          <a href="mailto:as@sitekx.de">as@sitekx.de</a>.
        </p>
      )}
    </form>
  );
}
