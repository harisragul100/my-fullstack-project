export interface WorkItem {
  id: string;
  title: string;
  category: string;
  serviceSlug: string;
  description: string;
  techStack: string[];
  year: string;
}

export const works: WorkItem[] = [
  {
    id: "work-1",
    title: "CommerceHub Storefront",
    category: "Web Development",
    serviceSlug: "web-development",
    description:
      "A high-converting e-commerce platform with real-time inventory tracking, instant search, and seamless checkout.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    year: "2026",
  },
  {
    id: "work-2",
    title: "PulseFit Companion App",
    category: "Mobile Development",
    serviceSlug: "mobile-development",
    description:
      "Cross-platform iOS and Android fitness tracker featuring offline workout sync and personalized progress analytics.",
    techStack: ["React Native", "TypeScript", "REST API"],
    year: "2026",
  },
  {
    id: "work-3",
    title: "FinScale Cloud Platform",
    category: "Cloud Solutions",
    serviceSlug: "cloud",
    description:
      "Zero-downtime AWS cloud migration with automated CI/CD pipelines, containerized microservices, and observability.",
    techStack: ["AWS", "Docker", "Kubernetes", "Terraform"],
    year: "2025",
  },
];
