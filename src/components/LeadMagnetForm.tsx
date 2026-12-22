"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Status = "idle" | "submitting" | "success" | "error";

export function LeadMagnetForm({
  resource,
  intentLabel,
  includeCompany = false,
  intentOptions,
  onSuccessRedirect,
}: {
  resource: string;
  intentLabel?: string;
  includeCompany?: boolean;
  intentOptions?: string[];
  onSuccessRedirect: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  const disabled = useMemo(() => status === "submitting", [status]);

  return (
    <form
      className="panel form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (disabled) return;

        const form = e.currentTarget;
        const data = new FormData(form);

        setStatus("submitting");
        setMessage("");

        try {
          const res = await fetch("/api/lead", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              resource,
              email: data.get("email"),
              firstName: data.get("firstName"),
              company: data.get("company"),
              intent: data.get("intent"),
            }),
          });

          if (!res.ok) {
            const body = (await res.json().catch(() => null)) as { error?: string } | null;
            throw new Error(body?.error || "Failed to submit.");
          }

          setStatus("success");
          router.push(onSuccessRedirect);
        } catch (err) {
          setStatus("error");
          setMessage(err instanceof Error ? err.message : "Something went wrong.");
        }
      }}
    >
      <div>
        <h2 className="d3">Request the resource</h2>
        <p className="muted" style={{ marginTop: 8 }}>Leave your email and I’ll send it to you. No spam.</p>
      </div>
      <>
        <div className="field">
          <label htmlFor="firstName">
            First name (optional)
          </label>
          <input
            id="firstName"
            name="firstName"
            disabled={disabled}
            className="input"
                        autoComplete="given-name"
          />
        </div>

        <div className="field">
          <label htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            required
            type="email"
            disabled={disabled}
            className="input"
            placeholder="you@company.com"
            autoComplete="email"
          />
        </div>

        {includeCompany ? (
          <div className="field">
            <label htmlFor="company">
              Company / Project (optional)
            </label>
            <input
              id="company"
              name="company"
              disabled={disabled}
              className="input"
              placeholder="What are you building?"
              autoComplete="organization"
            />
          </div>
        ) : null}

        {intentOptions?.length ? (
          <div className="field">
            <label htmlFor="intent">
              {intentLabel || "Intended use"}
            </label>
            <select
              id="intent"
              name="intent"
              disabled={disabled}
              className="input"
            >
              {intentOptions.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={disabled}
          className="btn"
        >
          {status === "submitting" ? "Sending…" : "Send it to me"}
        </button>

        {status === "error" && message ? (
          <p className="note bad" role="status">
            {message}
          </p>
        ) : null}
      </>
    </form>
  );
}
