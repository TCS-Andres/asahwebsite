/*
  Patient guides and printables. The PDFs were supplied by the practice's
  content partner in December 2026 and live in public/guides. The guidebook
  arrived as a Word file and was converted to PDF. Preview images in
  public/images/guides are renders of each file's first page.

  Shared by the Patient Resources page (full list) and the homepage highlight.
*/

export type GuideTopic = "Tongue Ties" | "Habits & Home Care";

export interface PatientGuide {
  slug: string;
  title: string;
  description: string;
  /** Short format label, such as "8-page guide" or "Printable, 1 page". */
  format: string;
  topic: GuideTopic;
  href: string;
  image: string;
  imageAlt: string;
  /** Rack cards are tall and narrow, so their previews are framed differently. */
  tall?: boolean;
}

export const featuredGuide: PatientGuide = {
  slug: "tongue-tie-guidebook",
  title: "The Complete Guide to Tongue Ties in Older Children & Adults",
  description:
    "Our full guidebook from Dr. Culotta. Learn what a tongue tie is, how tongue function connects to breathing, sleep, and posture, and what a whole-body care plan can look like. Includes a self-screening checklist you can bring to your visit.",
  format: "8-page guide",
  topic: "Tongue Ties",
  href: "/guides/tongue-tie-guidebook.pdf",
  image: "/images/guides/tongue-tie-guidebook.webp",
  imageAlt:
    "Cover of The Complete Guide to Tongue Ties in Older Children and Adults with Dr. Kacie Culotta",
};

export const guides: PatientGuide[] = [
  {
    slug: "tongue-tie-basics",
    title: "Tongue Tie Basics",
    description:
      "How tongue movement works in older children and adults, and what you might notice in daily life.",
    format: "Printable, 1 page",
    topic: "Tongue Ties",
    href: "/guides/tongue-tie-basics.pdf",
    image: "/images/guides/tongue-tie-basics.webp",
    imageAlt: "Preview of the Tongue Tie Basics handout",
  },
  {
    slug: "tongue-tie-evaluation",
    title: "Your Tongue Tie Evaluation",
    description:
      "What Dr. Culotta checks during an evaluation and how your care plan takes shape.",
    format: "Printable, 1 page",
    topic: "Tongue Ties",
    href: "/guides/tongue-tie-evaluation.pdf",
    image: "/images/guides/tongue-tie-evaluation.webp",
    imageAlt: "Preview of the Your Tongue Tie Evaluation handout",
  },
  {
    slug: "tongue-tie-sleep-and-breathing",
    title: "Tongue Tie, Sleep & Breathing",
    description:
      "How an airway evaluation looks at tongue posture and sleep, plus what to note at home before your visit.",
    format: "Printable, 1 page",
    topic: "Tongue Ties",
    href: "/guides/tongue-tie-sleep-and-breathing.pdf",
    image: "/images/guides/tongue-tie-sleep-and-breathing.webp",
    imageAlt: "Preview of the Tongue Tie, Sleep and Breathing handout",
  },
  {
    slug: "car-ride-mouth-exercises",
    title: "Car Ride Mouth Exercises",
    description:
      "Four quick myofunctional habits to practice with your child on the go. A few minutes on every drive adds up.",
    format: "Printable, 1 page",
    topic: "Habits & Home Care",
    href: "/guides/car-ride-mouth-exercises.pdf",
    image: "/images/guides/car-ride-mouth-exercises.webp",
    imageAlt: "Preview of the Car Ride Mouth Exercises printable",
  },
  {
    slug: "sleep-hygiene-wind-down-card",
    title: "Your Evening Wind Down",
    description:
      "Simple evening and all-day habits for more restful sleep, plus a short checklist of airway signs worth a closer look.",
    format: "2-sided card",
    topic: "Habits & Home Care",
    href: "/guides/sleep-hygiene-wind-down-card.pdf",
    image: "/images/guides/sleep-hygiene-wind-down-card.webp",
    imageAlt: "Preview of the Your Evening Wind Down sleep habits card",
    tall: true,
  },
  {
    slug: "oral-appliance-care-card",
    title: "Oral Appliance Care",
    description:
      "For patients with an oral sleep appliance: how to clean it, what to avoid, and your morning jaw and neck routine.",
    format: "Printable card",
    topic: "Habits & Home Care",
    href: "/guides/oral-appliance-care-card.pdf",
    image: "/images/guides/oral-appliance-care-card.webp",
    imageAlt: "Preview of the Oral Appliance Care card",
    tall: true,
  },
];

export const guideTopics: GuideTopic[] = ["Tongue Ties", "Habits & Home Care"];
