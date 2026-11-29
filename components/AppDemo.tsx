"use client";

import { useState } from "react";
import type { Demo } from "@/lib/projects";
import { Placeholder } from "./Placeholder";

/**
 * A live app in a phone frame. The app (a separate Flutter web build under
 * public/demos/) loads only when the visitor asks for it, because it is a few
 * MB. On phones the frame is hidden and a button opens the demo full screen.
 */
export function AppDemo({
  demo,
  title,
  autoStart = false,
  showFullScreen = true,
}: {
  demo: Demo;
  title: string;
  /** Load the app straight away (on the dedicated demo page). */
  autoStart?: boolean;
  /** Show the "Open full screen" link (hidden on the full-screen page itself). */
  showFullScreen?: boolean;
}) {
  const [started, setStarted] = useState(autoStart);

  return (
    <section className="demo" aria-label={`${title} live demo`}>
      <div className="device">
        {started && demo.ready ? (
          <iframe
            src={demo.src}
            title={`${title} – interactive demo`}
            allow="clipboard-write"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="poster">
            <Placeholder kind="shop" />
            {demo.ready ? (
              <>
                <p>Tap to load the working app. Everything runs on demo data.</p>
                <button type="button" className="btn btn-primary" onClick={() => setStarted(true)}>
                  Launch the live demo
                </button>
              </>
            ) : (
              <p>Live demo coming soon.</p>
            )}
          </div>
        )}
      </div>

      <div className="demo-info">
        <div className="demo-mobile">
          {demo.ready ? (
            <a className="btn btn-primary" href={demo.src}>
              Open the live demo
            </a>
          ) : (
            <p style={{ margin: 0, color: "var(--muted)" }}>Live demo coming soon.</p>
          )}
        </div>

        {demo.disclaimer && (
          <div className="box disclaimer" role="note">
            <h4>Demo only</h4>
            <p>{demo.disclaimer}</p>
          </div>
        )}

        {demo.tips && demo.tips.length > 0 && (
          <div className="box">
            <h4>Things to try</h4>
            <ul>
              {demo.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        )}

        {demo.accounts && demo.accounts.length > 0 && (
          <div className="box">
            <h4>Test accounts</h4>
            <ul>
              {demo.accounts.map((a) => (
                <li key={a.email}>
                  {a.label}: <code>{a.email}</code>
                  {a.password && (
                    <>
                      {" "}
                      / <code>{a.password}</code>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {demo.ready && (showFullScreen || !autoStart) && (
          <div className="row">
            {started && !autoStart && (
              <button type="button" className="btn btn-ghost" onClick={() => setStarted(false)}>
                Close the demo
              </button>
            )}
            {showFullScreen && (
              <a className="btn btn-ghost" href={demo.fullScreen}>
                Open full screen ↗
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
