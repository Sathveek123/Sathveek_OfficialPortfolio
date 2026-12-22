"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const btn = { minHeight: 50, padding: "0 24px", borderRadius: 6, border: 0, fontWeight: 700, fontSize: 16, display: "inline-flex", alignItems: "center", textDecoration: "none" };
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#12242d", color: "#eaf2f5", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ minHeight: "100vh", display: "grid", alignContent: "center", gap: 20, padding: "0 6vw", maxWidth: 720 }}>
          <h1 style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)", lineHeight: 1, margin: 0, letterSpacing: "-0.035em" }}>The site hit a fatal error.</h1>
          <p style={{ margin: 0, color: "#a3bac5", fontSize: 18 }}>Try again, or start over from the home page.</p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button type="button" onClick={reset} style={{ ...btn, background: "#ffc224", color: "#14252d" }}>
              Try again
            </button>
            {/* A full reload is intended: the app shell itself has failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ ...btn, background: "#1a313c", color: "#eaf2f5" }}>
              Go home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
