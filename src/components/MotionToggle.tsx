"use client";

import { Pause, Play } from "lucide-react";
import { useSyncExternalStore } from "react";
import { MOTION_EVENT, MOTION_KEY } from "@/components/blocks/BlockField";

const subscribe = (cb: () => void) => {
  window.addEventListener(MOTION_EVENT, cb);
  return () => window.removeEventListener(MOTION_EVENT, cb);
};

export function MotionToggle() {
  const paused = useSyncExternalStore(subscribe, () => localStorage.getItem(MOTION_KEY) === "1", () => false);

  return (
    <button
      type="button"
      className="menu-btn"
      onClick={() => {
        localStorage.setItem(MOTION_KEY, paused ? "0" : "1");
        window.dispatchEvent(new Event(MOTION_EVENT));
      }}
    >
      {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
      {paused ? "Play 3D motion" : "Pause 3D motion"}
    </button>
  );
}
