import { CaseStudy } from "../types";

export const cargo: CaseStudy = {
  slug: "cargo",
  flagship: true,
  index: "02",
  title: "Cargo — five systems into one experience architecture",
  org: "Coforge",
  role: "Associate Director – Design",
  years: "2024 – 2025",
  domain: "Enterprise Logistics · Experience Architecture",
  summary:
    "Leading UX for a global cargo-management platform, consolidating five disparate applications into one cohesive booking-to-operations experience.",
  diagram: "consolidation",
  sections: {
    context: {
      heading: "Context",
      body: [
        "A global cargo-management operation ran on five separate applications covering booking, shipment and operations — each built for a different moment in the workflow, none built with the others in mind.",
      ],
    },
    complexity: {
      heading: "Complexity",
      body: [
        "The fragmentation wasn't cosmetic. It lived in the data model, in the handoffs between teams, and in the mental model every user had to hold in their head just to move a shipment from booking through to operations.",
      ],
    },
    challenge: {
      heading: "Challenge",
      body: [
        "Unify five systems into a single, cohesive experience without breaking the specialised workflows each one had been built to serve.",
      ],
    },
    strategy: {
      heading: "Strategic thinking",
      body: [
        "Treated this as experience architecture, not a visual redesign — the priority was the structure connecting booking, shipment and operations. Interface decisions followed from that structure rather than the other way round.",
      ],
    },
    role: {
      heading: "My role",
      body: [
        "Led UX for the platform end to end — from experience architecture through to the unified interaction model across booking, shipment and operations.",
      ],
    },
    approach: {
      heading: "Approach",
      body: [
        "Traced the real workflow across all five legacy systems to find where the seams actually were, then rebuilt the information architecture around the shipment's lifecycle rather than around the old application boundaries.",
      ],
    },
    outcome: {
      heading: "Outcome",
      body: [
        "Five disparate applications consolidated into one streamlined ecosystem — improving collaboration across teams and reducing task completion time.",
      ],
    },
  },
};
