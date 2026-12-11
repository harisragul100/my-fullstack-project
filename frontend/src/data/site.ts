export interface NavLinkItem {
  label: string;
  to: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  primaryCta: NavLinkItem;
  secondaryCta: NavLinkItem;
  highlights: string[];
  stats: StatItem[];
  contact: {
    email: string;
    phone: string;
    location: string;
    emailDelivery: {
      serviceId: string;
      templateId: string;
      publicKey: string;
      captchaSiteKey: string;
    };
  };
  copyright: string;
}

export const siteConfig: SiteConfig = {
  name: "My First App",
  tagline: "Modern Digital Solutions",
  heroTitle: "Build scalable digital products",
  heroHighlight: "faster and smarter",
  heroDescription:
    "We design and engineer fast, reliable web, mobile, and cloud applications tailored to help your business grow.",
  primaryCta: {
    label: "Get in touch",
    to: "/contact",
  },
  secondaryCta: {
    label: "Explore Services",
    to: "/services",
  },
  highlights: [
    "Full-stack React & TypeScript engineering",
    "Cross-platform mobile development",
    "Secure, scalable cloud infrastructure",
  ],
  stats: [
    { label: "Projects Delivered", value: "50+" },
    { label: "Client Satisfaction", value: "99%" },
    { label: "Support & Uptime", value: "24/7" },
  ],
  contact: {
    email: "pvharisragul06@gmail.com",
    phone: "+91 8610577691",
    location: "Remote / Worldwide",
    emailDelivery: {
      serviceId: "service_kq0un4j",
      templateId: "template_798n94w",
      publicKey: "aUFkl-OsUuBsq091B",
      captchaSiteKey: "6Ldy8EQuAAAAAJSbZzEVbNrbkGdgOueYKcSxZC1r",
    },
  },
  copyright: "© 2026 My First App. All rights reserved.",
};
