import {
  Award,
  BarChart3,
  Briefcase,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  GraduationCap,
  Layers,
  Sparkles,
  Table2,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const ICON_REGISTRY: Record<string, LucideIcon> = {
  Award,
  BarChart3,
  Briefcase,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  GraduationCap,
  Layers,
  Snowflake: Database,
  Sparkles,
  Table2,
  Terminal,
  Workflow,
};

export function DynamicIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const IconComponent = ICON_REGISTRY[name] ?? Code2;
  return <IconComponent className={className} aria-hidden="true" />;
}
