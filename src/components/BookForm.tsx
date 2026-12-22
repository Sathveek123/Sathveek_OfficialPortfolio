"use client";

import { useState } from "react";

const defaults = { name: "", email: "", company: "", what: "", challenge: "", stack: "", meetingType: "30" };
type Key = keyof typeof defaults;

export function BookForm() {
  const [state, setState] = useState(defaults);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const bind = (id: Key) => ({
    id,
    name: id,
    className: "input",
    value: state[id],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setState((s) => ({ ...s, [id]: e.target.value })),
  });

  if (status === "success") {
    return (
      <div className="panel" role="status">
        <h2 className="d2">Request received.</h2>
        <p className="lead" style={{ marginTop: 16 }}>
          I’ll reply by email to agree a time for your {state.meetingType}-minute call. Have three questions ready, and any diagrams or
          docs you’d like to go through.
        </p>
      </div>
    );
  }

  return (
    <form
      className="panel form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (status === "submitting") return;
        setStatus("submitting");
        try {
          const res = await fetch("/api/book", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(state),
          });
          if (!res.ok) {
            const body = (await res.json().catch(() => null)) as { error?: string } | null;
            throw new Error(body?.error || "Failed to submit.");
          }
          setStatus("success");
        } catch (err) {
          setStatus("error");
          setError(err instanceof Error ? err.message : "Something went wrong.");
        }
      }}
    >
      <div className="field">
        <label htmlFor="meetingType">How long do you need?</label>
        <select {...bind("meetingType")}>
          <option value="15">15 minutes, a quick question</option>
          <option value="30">30 minutes, a strategy discussion</option>
          <option value="60">60 minutes, a deep-dive review</option>
        </select>
      </div>
      <div className="pair">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input {...bind("name")} required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input {...bind("email")} type="email" required autoComplete="email" placeholder="you@company.com" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="what">What are you building?</label>
        <textarea {...bind("what")} required placeholder="Context and goals" />
      </div>
      <div className="field">
        <label htmlFor="challenge">What’s the biggest technical challenge right now?</label>
        <textarea {...bind("challenge")} required />
      </div>
      <div className="pair">
        <div className="field">
          <label htmlFor="company">Company or project (optional)</label>
          <input {...bind("company")} autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="stack">Current stack (optional)</label>
          <input {...bind("stack")} placeholder="Next.js, Python, Postgres" />
        </div>
      </div>
      <button type="submit" className="btn" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Request the call"}
      </button>
      {status === "error" ? (
        <p className="note bad" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
