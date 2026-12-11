export interface AboutValue {
  title: string;
  description: string;
}

export const aboutContent = {
  eyebrow: "About us",
  title: "A thoughtful engineering partner for your next chapter.",
  description:
    "We bring product thinking and dependable engineering together to help teams turn ambitious ideas into useful digital products.",
  mission:
    "Our mission is to make high-quality software feel clear, collaborative, and achievable at every stage—from the first sketch to long-term support.",
  values: [
    { title: "Start with people", description: "We listen carefully, make decisions with users in mind, and keep communication open." },
    { title: "Build for the long term", description: "We favor accessible, maintainable foundations that can grow with your product." },
    { title: "Make progress visible", description: "Small, regular releases help teams learn early and stay confident in the work." },
  ] satisfies AboutValue[],
};
