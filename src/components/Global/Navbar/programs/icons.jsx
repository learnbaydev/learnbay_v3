import { ArrowUpRight, Phone } from "lucide-react-v1";
import { cn } from "@/v3/lib/utils";

/* The menu is on every page, so it uses the plain icons (the animated set of src/v3 would load its animation library
   on pages that do not use it). */
export {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  ChartColumn as BarChart3,
  ChevronDown,
  ChevronRight,
  CloudUpload,
  CodeXml as Code2,
  Menu,
  Rocket,
  Search,
  Sparkles,
  Star,
  X,
} from "lucide-react-v1";

/** the orange circle at the end of a button */
export function Dot({ icon = "arrow" }) {
  return (
    <span aria-hidden className={cn("v9-dot", icon !== "arrow" && `v9-dot--${icon}`)}>
      {icon === "phone" ? <Phone strokeWidth={2.25} /> : <ArrowUpRight strokeWidth={2.25} />}
    </span>
  );
}
