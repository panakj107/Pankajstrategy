export type Diagram =
  | "network"
  | "consolidation"
  | "studio-build"
  | "agentic-loop";

export interface CaseStudySection {
  heading: string;
  body: string[];
}

export interface CaseStudy {
  slug: string;
  flagship: boolean;
  index: string;
  title: string;
  org: string;
  role: string;
  years: string;
  domain: string;
  summary: string;
  diagram: Diagram;
  sections: {
    context: CaseStudySection;
    complexity: CaseStudySection;
    challenge: CaseStudySection;
    strategy: CaseStudySection;
    role: CaseStudySection;
    approach: CaseStudySection;
    outcome: CaseStudySection;
  };
}

export type CareerThread = "spine" | "community";

export interface CareerEntry {
  years: string;
  org: string;
  role: string;
  phase: string;
  description: string;
  thread: CareerThread;
}
