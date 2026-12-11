export interface AdminMetric {
  label: string;
  value: string;
  detail: string;
}

export const adminMetrics: AdminMetric[] = [
  { label: "Active services", value: "03", detail: "Web, mobile, and cloud" },
  { label: "Featured projects", value: "03", detail: "Across three industries" },
  { label: "Client stories", value: "03", detail: "Ready to feature" },
];

export const adminProfile = { name: "Site administrator", initials: "SA" };
