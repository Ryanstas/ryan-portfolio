"use client";

import { useState } from "react";

type Props = {
  src: string;
  aspect?: "portrait" | "landscape";
};

export default function DemoVideo({ src, aspect = "portrait" }: Readonly<Props>) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="btn video-btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="play-ico" aria-hidden="true">
          {open ? "×" : "▶"}
        </span>
        {open ? "Hide demo" : "Watch demo"}
      </button>
      {open && (
        <div className={`video-wrap video-${aspect}`}>
          <video controls preload="metadata" autoPlay playsInline>
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}
    </>
  );
}
