import { websitePackages } from "@/content/pricing";

export type Question = { question: string; answer: string };

const prices = websitePackages.map((item) => `${item.name} from ${item.price}`).join(", ");

export const questions: readonly Question[] = [
  {
    question: "What does a website cost?",
    answer: `Our introductory starting prices are: ${prices}. The final price depends on your scope, content and functionality. You get a written proposal with the price before any work starts.`,
  },
  {
    question: "What is included in a website package?",
    answer:
      "Design and build, a responsive layout, basic SEO setup, deployment and launch, and two feedback rounds. Texts and images come from you unless the proposal says otherwise. Extra pages or features beyond the agreed scope are quoted separately.",
  },
  {
    question: "Who pays for hosting and the domain?",
    answer:
      "You own your domain and hosting account, so the site always stays yours. We help you set them up, deploy the site and hand over access. Domain renewals and hosting fees are paid to the provider and are not part of the website price.",
  },
  {
    question: "How do you price custom software?",
    answer:
      "Every software project is different, so we don't publish a starting price. We first talk through your goals, process and requirements, then define the scope together. You receive a tailored proposal with a transparent estimate before anything is built.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Ongoing care is optional and separate from building the site. A care plan can cover monitoring, maintenance, backups where supported, small defined content updates and support, and is quoted to match your site. Domain renewals, paid tools and exceptional usage may be billed separately.",
  },
];
