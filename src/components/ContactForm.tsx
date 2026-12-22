"use client";

import { useState } from "react";
import { social } from "@/lib/site";

const empty = { name: "", email: "", message: "" };

export function ContactForm({ title = "Send a message" }: { title?: string }) {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  const bind = (key: keyof typeof empty) => ({
    id: `contact-${key}`,
    name: key,
    value: form[key],
    required: true,
    className: "input",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((p) => ({ ...p, [key]: e.target.value })),
  });

  return (
    <form id="contact-form" onSubmit={handleSubmit} className="panel form">
      <h2 className="d3">{title}</h2>
      <div className="field">
        <label htmlFor="contact-name">Name</label>
        <input type="text" autoComplete="name" {...bind("name")} />
      </div>
      <div className="field">
        <label htmlFor="contact-email">Email</label>
        <input type="email" autoComplete="email" placeholder="you@company.com" {...bind("email")} />
      </div>
      <div className="field">
        <label htmlFor="contact-message">What are you building?</label>
        <textarea rows={5} {...bind("message")} />
      </div>
      <button type="submit" className="btn" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
      <div role="status">
        {status === "success" ? <p className="note ok">Message sent. I’ll get back to you within 24 hours.</p> : null}
        {status === "error" ? (
          <p className="note bad">
            That didn’t send. Try again, or{" "}
            <a href={social.linkedin} target="_blank" rel="noreferrer" className="underline">
              message me on LinkedIn
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}
