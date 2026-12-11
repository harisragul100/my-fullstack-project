export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "testimonial-1",
    name: "Sarah Jenkins",
    role: "Product Lead",
    company: "CommerceHub",
    quote:
      "They transformed our legacy web portal into a fast, intuitive React application ahead of schedule and exceeded every performance benchmark.",
    rating: 5,
  },
  {
    id: "testimonial-2",
    name: "David Patel",
    role: "CTO",
    company: "PulseFit",
    quote:
      "Their mobile engineering team delivered a rock-solid iOS and Android release with smooth offline support and great attention to detail.",
    rating: 5,
  },
  {
    id: "testimonial-3",
    name: "Elena Rostova",
    role: "VP of Engineering",
    company: "FinScale",
    quote:
      "Migrating our infrastructure to AWS felt effortless. Deployment times dropped dramatically and our uptime has been flawless.",
    rating: 5,
  },
];
