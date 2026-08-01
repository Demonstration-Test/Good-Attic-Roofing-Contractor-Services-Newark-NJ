import Link from "next/link";

import { services } from "@/content/services";

import { ArrowIcon } from "./icons";

function ServiceDiagram({ index }: { index: number }) {
  const paths = [
    "M4 29 24 12l20 17M10 29h28M18 21h12",
    "M5 15h38v8H11c0 9 5 14 13 14s13-5 13-14",
    "M5 28 24 12l19 16M11 28h26M13 31h22v7H13z",
    "M5 17h14v14H5M19 20c8 0 8 8 16 8h8M19 28c8 0 8 8 16 8h8",
    "M14 40V16h20v24M11 16h26M20 16v-5h8v5M18 25h12M18 31h12",
    "M5 31 24 13l19 18M16 30h16M18 30v8h12v-8M24 38v7M18 42l-4 3M30 42l4 3",
  ];

  return (
    <svg className="service-diagram" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d={paths[index] ?? paths[0]} />
    </svg>
  );
}

export function ServiceList() {
  return (
    <ol className="service-list">
      {services.map((service, index) => (
        <li key={service.id}>
          <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
          <ServiceDiagram index={index} />
          <div className="service-copy">
            <h2>{service.name}</h2>
            <p>{service.summary}</p>
          </div>
          <Link href={service.href} className="service-link" prefetch={false}>
            <span>View service</span>
            <ArrowIcon className="icon" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
