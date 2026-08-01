import type { FieldIssue, RequestField } from "./request-types";

const fieldLabels: Record<RequestField, string> = {
  serviceId: "Service",
  name: "Name",
  phone: "Phone",
  email: "Email",
  callbackPeriod: "Callback period",
  description: "Concern description",
};

export function RequestErrorSummary({ issues }: { issues: FieldIssue[] }) {
  if (issues.length === 0) return null;

  return (
    <div className="request-error-summary" id="request-error-summary" role="alert" tabIndex={-1}>
      <p>Check the highlighted information before continuing.</p>
      <ul>
        {issues.map((issue) => (
          <li key={`${issue.field}-${issue.message}`}>
            <a href={`#${issue.field}`}>{fieldLabels[issue.field]}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
