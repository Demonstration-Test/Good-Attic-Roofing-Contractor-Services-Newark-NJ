import { ArrowIcon } from "@/components/icons";
import { services } from "@/content/services";

import type { RequestEvent, RequestState } from "./request-types";

type ServiceStepProps = {
  state: RequestState;
  dispatch: React.Dispatch<RequestEvent>;
};

export function ServiceStep({ state, dispatch }: ServiceStepProps) {
  const issue = state.issues.find((item) => item.field === "serviceId");

  return (
    <div className="request-step request-service-step">
      <fieldset className="request-service-fieldset" aria-describedby={issue ? "serviceId-error" : undefined}>
        <legend>
          <span className="request-kicker">Step 1 of 3</span>
          <h2>Choose a service</h2>
        </legend>
        {issue ? (
          <p className="field-error" id="serviceId-error">
            {issue.message}
          </p>
        ) : null}
        <div className="request-service-options">
          {services.map((service, index) => (
            <label className="request-service-option" key={service.id}>
              <input
                id={index === 0 ? "serviceId" : undefined}
                type="radio"
                name="serviceId"
                value={service.id}
                checked={state.values.serviceId === service.id}
                onChange={() => dispatch({ type: "SELECT_SERVICE", serviceId: service.id })}
              />
              <span className="request-service-option__number" aria-hidden="true">0{index + 1}</span>
              <span className="request-service-option__name">{service.name}</span>
              <span className="request-service-option__mark" aria-hidden="true" />
            </label>
          ))}
        </div>
      </fieldset>
      <div className="request-step-actions request-step-actions--end">
        <button className="action action--dark" type="button" onClick={() => dispatch({ type: "CONTINUE" })}>
          <span>Continue</span>
          <ArrowIcon className="icon" />
        </button>
      </div>
    </div>
  );
}
