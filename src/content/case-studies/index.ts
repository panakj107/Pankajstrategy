import { CaseStudy } from "../types";
import { forgeX } from "./forge-x";
import { cargo } from "./cargo";
import { ubs } from "./ubs";
import { societeGenerale } from "./societe-generale";

export const caseStudies: CaseStudy[] = [forgeX, cargo, ubs, societeGenerale];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export const flagshipCaseStudies = caseStudies.filter((c) => c.flagship);
