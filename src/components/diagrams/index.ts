import { Diagram } from "@/content/types";
import { NetworkDiagram } from "./NetworkDiagram";
import { ConsolidationDiagram } from "./ConsolidationDiagram";
import { StudioBuildDiagram } from "./StudioBuildDiagram";
import { AgenticLoopDiagram } from "./AgenticLoopDiagram";

export const diagramRegistry: Record<Diagram, React.ComponentType<{ className?: string }>> = {
  network: NetworkDiagram,
  consolidation: ConsolidationDiagram,
  "studio-build": StudioBuildDiagram,
  "agentic-loop": AgenticLoopDiagram,
};
