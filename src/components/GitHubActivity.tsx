"use client";

import Image from "next/image";
import { Rows, Facts } from "@/components/kit";
import { useEffect, useMemo, useState } from "react";

type GitHubPayload = {
  ok: boolean;
  user: {
    login: string;
    name: string | null;
    avatarUrl: string;
    url: string;
    publicRepos: number;
    followers: number;
    following: number;
  };
  recent: Array<{ id: string; type: string; repo: string; action: string; createdAt: string }>;
};

type Status = "idle" | "loading" | "success" | "error";

const eventNames: Record<string, string> = {
  PushEvent: "Pushed code",
  CreateEvent: "Created a branch or repository",
  PullRequestEvent: "Pull request",
  IssuesEvent: "Issue",
  WatchEvent: "Starred",
  ForkEvent: "Forked",
};

function formatEvent(e: { type: string; action: string }) {
  return eventNames[e.type] ?? e.type.replace("Event", "");
}

export function GitHubActivity({ username }: { username?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<GitHubPayload | null>(null);
  const [error, setError] = useState<string>("");

  const qs = useMemo(() => {
    return username ? `?username=${encodeURIComponent(username)}` : "";
  }, [username]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setStatus("loading");
      setError("");

      try {
        const res = await fetch(`/api/github${qs}`);
        if (!res.ok) {
          const body = (await res.json().catch(() => null)) as { error?: string } | null;
          throw new Error(body?.error || "Failed to load GitHub data.");
        }
        const payload = (await res.json()) as GitHubPayload;
        if (!cancelled) {
          setData(payload);
          setStatus("success");
        }
      } catch (e) {
        if (!cancelled) {
          setStatus("error");
          setError(e instanceof Error ? e.message : "Failed to load GitHub data.");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [qs]);

  if (status === "error") {
    return (
      <p className="note" role="status">
        GitHub isn’t responding right now. {error}
      </p>
    );
  }
  if (status !== "success" || !data) return <p className="muted" role="status">Loading GitHub activity…</p>;

  return (
    <div className="stacked" style={{ display: "grid", gap: 40 }}>
      <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
        <Image src={data.user.avatarUrl} alt="" width={64} height={64} style={{ borderRadius: 6 }} />
        <div>
          <p className="d3">{data.user.name || data.user.login}</p>
          <a href={data.user.url} target="_blank" rel="noreferrer" className="link">
            View GitHub profile
          </a>
        </div>
      </div>
      <Facts
        items={[
          { label: "Public repositories", value: data.user.publicRepos },
          { label: "Followers", value: data.user.followers },
          { label: "Following", value: data.user.following },
        ]}
      />
      {data.recent.length ? <Rows items={data.recent.map((e) => ({ title: e.repo, aside: formatEvent(e) })).filter((e, i, all) => all.findIndex((x) => x.title === e.title) === i)} /> : null}
    </div>
  );
}
