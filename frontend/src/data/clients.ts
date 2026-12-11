export interface ClientItem {
  name: string;
  industry: string;
  service: string;
}

export const clients: ClientItem[] = [
  { name: "CommerceHub", industry: "Commerce", service: "Web development" },
  { name: "PulseFit", industry: "Health & fitness", service: "Mobile development" },
  { name: "FinScale", industry: "Financial technology", service: "Cloud solutions" },
];
