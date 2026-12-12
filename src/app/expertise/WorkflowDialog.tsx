"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { animate } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { DESIGN_TOOLS } from "@/data/design-tools";

export function WorkflowDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [dismissed, setDismissed] = useState(false);
  const reduceMotion = useReducedMotionPreference();

  useEffect(() => {
    function dismissTip(event: KeyboardEvent) {
      if (event.key === "Escape") setDismissed(true);
    }
    document.addEventListener("keydown", dismissTip);
    return () => document.removeEventListener("keydown", dismissTip);
  }, []);

  return (
    <>
      <button
        className="expertise-trigger"
        aria-haspopup="dialog"
        aria-describedby="workflow-tip"
        onClick={() => dialog.current?.showModal()}
        onFocus={() => setDismissed(false)}
        onMouseEnter={() => setDismissed(false)}
      >
        View workflows <ArrowUpRight size={15} aria-hidden="true" />
      </button>
      <span role="tooltip" id="workflow-tip" hidden={dismissed}>
        Design, drafting, 3D modeling and cloud development
      </span>
      <dialog
        ref={dialog}
        className="expertise-dialog"
        aria-labelledby="workflow-heading"
        onClose={() => setDismissed(true)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onToggle={(event) => {
          if (event.currentTarget.open && !reduceMotion) {
            animate(
              event.currentTarget,
              { opacity: [0, 1], y: [6, 0] },
              { duration: 0.16, ease: "easeOut" },
            );
          }
        }}
      >
        <div>
          <header>
            <h2 id="workflow-heading">{DESIGN_TOOLS.heading}</h2>
            <button aria-label="Close workflows" onClick={() => dialog.current?.close()}>
              <X size={18} aria-hidden="true" />
            </button>
          </header>
          <p>{DESIGN_TOOLS.description}</p>
          {DESIGN_TOOLS.groups.map(({ category, tools }) => (
            <section key={category}>
              <h3>{category}</h3>
              <dl>
                {tools.map(({ id, name, focus }) => (
                  <div key={id}>
                    <dt>{name}</dt>
                    <dd>{focus}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </dialog>
    </>
  );
}
