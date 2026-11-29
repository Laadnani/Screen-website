"use client";

import { useEffect, useState } from "react";
import type { Step } from "@/lib/projects";
import { site } from "@/lib/site";

/**
 * Sticky vertical stepper. It follows the visitor's scroll through the step
 * sections (#step-1, #step-2…): steps above are done (tick), the one in view
 * is current, the rest are still to come. Clicking a step scrolls to it.
 */
export function Stepper({ steps }: { steps: Step[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const sections = steps
      .map((_, i) => document.getElementById(`step-${i + 1}`))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const update = () => {
      // The current step is the last one whose top has passed 40% of the screen.
      const line = window.innerHeight * 0.4;
      let index = 0;
      sections.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) index = i;
      });
      // Past the last step's section: every step is done.
      const last = sections[sections.length - 1].getBoundingClientRect();
      setCurrent(last.bottom < line ? steps.length : index);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [steps]);

  return (
    <div className="stepper" role="navigation" aria-label="From Shopify store to app, step by step">
      <h4 className="stepper-label">Store to app</h4>
      <ol>
        {steps.map((s, i) => {
          const state = i < current ? "done" : i === current ? "current" : "todo";
          return (
            <li key={s.title} className={`st st-${state}`}>
              <a href={`#step-${i + 1}`} aria-current={state === "current" ? "step" : undefined}>
                <span className="st-dot" aria-hidden="true">
                  {state === "done" ? (
                    <svg viewBox="0 0 24 24" width="16" height="16">
                      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="st-text">
                  <span className="st-num">Step {i + 1}</span>
                  <span className="st-title">{s.title}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <a className="stepper-help" href={site.upwork} target="_blank" rel="noopener noreferrer">
        <span className="q" aria-hidden="true">?</span>
        <span>
          <span className="muted">Have a question?</span>
          <strong>Contact me</strong>
        </span>
      </a>
    </div>
  );
}
