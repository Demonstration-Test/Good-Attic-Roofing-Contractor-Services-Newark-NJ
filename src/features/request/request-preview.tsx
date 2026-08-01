"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useReducer, useRef } from "react";

import { DemoNotice } from "@/components/demo-notice";

import { DetailsStep } from "./details-step";
import { PreparedStep } from "./prepared-step";
import { initialRequestState, requestReducer } from "./request-machine";
import { ReviewStep } from "./review-step";
import { ServiceStep } from "./service-step";

export function RequestPreview() {
  const [state, dispatch] = useReducer(requestReducer, initialRequestState);
  const reduceMotion = useReducedMotion();
  const regionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!state.focusTarget) return;
    const selector =
      state.focusTarget === "serviceId"
        ? '[name="serviceId"]'
        : `#${state.focusTarget}`;
    regionRef.current?.querySelector<HTMLElement>(selector)?.focus();
  }, [state.focusTarget, state.issues]);

  useEffect(() => {
    if (state.step !== "prepared") return;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }, [reduceMotion, state.step]);

  return (
    <div
      className={`request-preview${state.step === "prepared" ? " request-preview--prepared" : ""}`}
      ref={regionRef}
    >
      {state.step !== "prepared" ? (
        <header className="request-preview-heading">
          <h1>Prepare a service request</h1>
          <p>Build a request summary locally, then call the business to make contact.</p>
        </header>
      ) : null}
      {state.step === "service" || state.step === "details" ? <DemoNotice /> : null}
      {state.step !== "prepared" ? (
        <div className="request-progress" aria-label={`Request preview: ${state.step}`}>
          <span className={state.step === "service" ? "is-current" : "is-complete"}>01 Service</span>
          <span className={state.step === "details" ? "is-current" : state.step === "service" ? "" : "is-complete"}>02 Details</span>
          <span className={state.step === "review" ? "is-current" : ""}>03 Review</span>
        </div>
      ) : null}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={state.step}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: reduceMotion ? 0 : .22, ease: "easeOut" }}
        >
          {state.step === "service" ? <ServiceStep state={state} dispatch={dispatch} /> : null}
          {state.step === "details" ? <DetailsStep state={state} dispatch={dispatch} /> : null}
          {state.step === "review" ? <ReviewStep state={state} dispatch={dispatch} /> : null}
          {state.step === "prepared" && state.summary ? (
            <PreparedStep summary={state.summary} dispatch={dispatch} />
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
