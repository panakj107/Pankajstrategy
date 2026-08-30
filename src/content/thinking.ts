export interface ThinkingPiece {
  index: string;
  title: string;
  tag: string;
  body: string[];
}

export const thinking: ThinkingPiece[] = [
  {
    index: "01",
    title: "Design earns its seat at the table by being useful there first",
    tag: "Design leadership",
    body: [
      "Most design organisations ask for a seat in the room where strategy gets decided. The ones that get it usually stopped asking — they showed up in discovery and proposal conversations with something the business couldn't get anywhere else: a clear read on the problem before anyone had committed to a solution.",
      "That's a different skill from craft, and it's the one that actually moves design from a delivery function to a strategic one.",
    ],
  },
  {
    index: "02",
    title: "Service design is a leadership discipline, not a research method",
    tag: "Service design",
    body: [
      "Service design gets taught as a toolkit — journey maps, blueprints, personas. Used inside a bank or an enterprise platform, it's something closer to an organisational X-ray: it shows you where a business's internal silos are creating the experience its customers actually feel.",
      "Reading that X-ray, and acting on what it shows across teams that don't normally talk to each other, is a leadership job as much as a design one.",
    ],
  },
  {
    index: "03",
    title: "AI needs to be designed as a collaborator, not shipped as a feature",
    tag: "AI experience design",
    body: [
      "An AI system that acts — not just answers — changes the design question. It's no longer only about what's on screen. It's about where the system should move on its own, where it should hand control back to a person, and how a user builds enough trust in that boundary to actually rely on it.",
      "Get that interaction model wrong and no amount of interface polish fixes it. That's the work agentic experience design is actually for.",
    ],
  },
  {
    index: "04",
    title: "Communities build design maturity faster than mandates do",
    tag: "Community",
    body: [
      "You can mandate a design process. You can't mandate a design culture — people have to want to be good at the craft, and that mostly comes from seeing peers outside their own team doing it well.",
      "Co-founding Service Design Drinks India came from that belief: a room of practitioners comparing real work moves a field further than another internal playbook.",
    ],
  },
];
