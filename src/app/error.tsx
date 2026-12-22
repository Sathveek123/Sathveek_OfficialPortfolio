"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="page-head" data-form="text:OOPS" data-side="right">
      <div className="wrap">
        <div className="copy">
          <h1 className="d1">Something broke.</h1>
          <p className="lead">Try again. If it keeps happening, let me know and I’ll fix it.</p>
          <div className="btns">
            <button type="button" onClick={reset} className="btn">
              Try again
            </button>
            <Link href="/contact" className="btn quiet">
              Report it
            </Link>
          </div>
          {error.digest ? <p className="muted small" style={{ marginTop: 24 }}>Reference: {error.digest}</p> : null}
        </div>
      </div>
    </main>
  );
}
