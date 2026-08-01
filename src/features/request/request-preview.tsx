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

  return (
    <div className="request-preview" ref={regionRef}>
      <div className="request-progress" aria-label={`Request preview: ${state.step}`}>
        <span className={state.step === "service" ? "is-current" : "is-complete"}>01 Service</span>
        <span className={state.step === "details" ? "is-current" : state.step === "service" ? "" : "is-complete"}>02 Details</span>
        <span className={state.step === "review" || state.step === "prepared" ? "is-current" : ""}>03 Review</span>
      </div>
      {state.step === "service" ? <DemoNotice /> : null}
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
