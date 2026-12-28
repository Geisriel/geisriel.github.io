import type { ImageMetadata } from "astro";
import caitlin from "../images/testimonialCaitlin.png";
import leonidas from "../images/testimonialLeo.png";

export interface Testimonial {
  /** Shortened excerpt shown on the site. Full recommendation is on LinkedIn. */
  quote: string;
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
    name: "Caitlin Jones",
    role: "Chief Product Officer, Provenance",
    photo: caitlin,
    profileUrl: "https://www.linkedin.com/in/caitlin-jones-80b1b83b/",
  },
  {
    quote:
      "Gabriel joined our team as a product discovery expert. He executed thorough user research, ideation, and concept development, seamlessly taking features from initial ideas all the way through to UI design…",
    name: "Leonidas Spiliopoulos",
    role: "Chief Product Officer, Wattstor",
    photo: leonidas,
    profileUrl: "https://www.linkedin.com/in/leonidas-spiliopoulos-99a00221/",
  },
];
