export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortDescription: "Modern, fast, and responsive web applications.",
    description:
      "We build scalable full-stack web applications using React, TypeScript, and modern backend architectures tailored to your business needs.",
    features: [
      "Custom React & TypeScript frontends",
      "REST & GraphQL API integration",
      "Performance optimization and SEO",
      "Responsive, accessible UI design",
    ],
  },
  {
    slug: "mobile-development",
    title: "Mobile Development",
    shortDescription: "Cross-platform mobile experiences for iOS and Android.",
    description:
      "We design and develop intuitive mobile applications that deliver native-like performance and consistent user experiences across devices.",
    features: [
      "iOS and Android cross-platform apps",
      "Offline-first data synchronization",
      "Push notifications & real-time updates",
      "App Store and Play Store deployment",
    ],
  },
  {
    slug: "cloud",
    title: "Cloud Solutions",
    shortDescription: "Reliable, scalable cloud infrastructure and DevOps.",
    description:
      "We help teams architect, migrate, and automate cloud infrastructure with high availability, security, and CI/CD best practices.",
    features: [
      "Cloud architecture & migration",
      "CI/CD pipeline automation",
      "Containerization with Docker & Kubernetes",
      "Monitoring, security, and scaling",
    ],
  },
];
