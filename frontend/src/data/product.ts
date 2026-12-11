export interface ProductItem {
  name: string;
  description: string;
  href: string;
  status: "Available" | "Coming soon";
}

export const products: ProductItem[] = [
  { name: "Product strategy", description: "Turn an early idea into a focused roadmap and a plan your team can act on.", href: "/contact", status: "Available" },
  { name: "Digital platforms", description: "Purpose-built web and mobile experiences designed around your customers.", href: "/services/web-development", status: "Available" },
  { name: "Cloud foundations", description: "Reliable infrastructure that supports a secure and confident launch.", href: "/services/cloud", status: "Available" },
];
