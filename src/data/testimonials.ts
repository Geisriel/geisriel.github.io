import type { ImageMetadata } from "astro";
import caitlin from "../images/testimonialCaitlin.png";
import leonidas from "../images/testimonialLeo.png";

export interface Testimonial {
  /** Shortened excerpt shown on the site. Full recommendation is on LinkedIn. */
  quote: string;
  /** Full recommendation, one string per paragraph. Shown via "Read full quote". */
  fullQuote: string[];
  name: string;
  role: string;
  photo: ImageMetadata;
  profileUrl: string;
}

export const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/gabriel-brueckner/";

export const testimonials: Testimonial[] = [
  {
    quote:
      "Gabriel is an exceptional product talent… His deep end-to-end expertise across Product Strategy and Design gives him the rare ability to take an idea from strategy, user research, and concept development through to launch…",
    fullQuote: [
      "Gabriel is an exceptional product talent and someone I was lucky enough to work alongside for nearly three years. His deep end-to-end expertise across Product Strategy and Design gives him the rare ability to take an idea from strategy, user research, and concept development through to launch.",
      "He particularly shines when breaking new ground and balancing innovative MVPs with long-term vision and business results. His creative and practical approach transformed how we delivered product at Provenance and makes him one of my favourite people to ideate with.",
    ],
    name: "Caitlin Jones",
    role: "Chief Product Officer, Provenance",
    photo: caitlin,
    profileUrl: "https://www.linkedin.com/in/caitlin-jones-80b1b83b/",
  },
  {
    quote:
      "Gabriel joined our team as a product discovery expert. He executed thorough user research, ideation, and concept development, seamlessly taking features from initial ideas all the way through to UI design…",
    fullQuote: [
      "Gabriel joined our team at the perfect moment as a product discovery expert. He executed thorough user research, ideation, and concept development, seamlessly taking features from initial ideas all the way through to UI design. Gabriel also collaborated effectively with our frontend engineers during implementation.",
      "Additionally, he provided invaluable support in product management responsibilities. He structured product initiatives for our 'Podium' web app and assisted with requirements gathering and documentation. I highly recommend Gabriel for any digital product needs, especially in smaller teams.",
    ],
    name: "Leonidas Spiliopoulos",
    role: "Chief Product Officer, Wattstor",
    photo: leonidas,
    profileUrl: "https://www.linkedin.com/in/leonidas-spiliopoulos-99a00221/",
  },
];
