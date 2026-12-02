"use client";
import { useState } from "react";

/** Loads the live site in a sandboxed iframe only on request (keeps pages fast and respects sites that block framing). */
export function LivePreview({ url, name }: { url: string; name: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="mt-6">
      {!on ? (
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" onClick={() => setOn(true)} className="btn btn-ghost-light">
            Load live preview
          </button>
          <p className="text-xs text-ink/55">Some sites block embedding. If it stays blank, use the Visit Live Site link.</p>
        </div>
      ) : (
        <div className="frame">
          <div className="frame-bar">
            <span className="frame-dot" />
            <span className="frame-dot" />
            <span className="frame-dot" />
            <span className="frame-url">{url}</span>
          </div>
          <iframe
            src={url}
            title={`Live preview of ${name}`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            className="block h-[70vh] w-full bg-white"
          />
        </div>
      )}
    </div>
  );
}
