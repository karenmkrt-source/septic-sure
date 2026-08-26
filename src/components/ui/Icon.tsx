import {
  AlertTriangle,
  Beaker,
  BookOpen,
  Briefcase,
  Building2,
  Droplets,
  FileCheck,
  FlaskConical,
  GlassWater,
  Gauge,
  Headphones,
  Home,
  Layers,
  Leaf,
  Lock,
  MapPin,
  Recycle,
  School,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trees,
  Utensils,
  Waves,
  Wind,
  type LucideIcon,
} from "lucide-react";

export const iconMap = {
  beaker: Beaker,
  cup: GlassWater,
  toilet: Waves,
  wind: Wind,
  droplets: Droplets,
  layers: Layers,
  "alert-triangle": AlertTriangle,
  trash: Trash2,
  "flask-conical": FlaskConical,
  recycle: Recycle,
  "shield-check": ShieldCheck,
  gauge: Gauge,
  home: Home,
  leaf: Leaf,
  "map-pin": MapPin,
  "book-open": BookOpen,
  headset: Headphones,
  lock: Lock,
  "file-check": FileCheck,
  trees: Trees,
  "building-2": Building2,
  utensils: Utensils,
  school: School,
  briefcase: Briefcase,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

export function Icon({
  name,
  className,
}: {
  name: IconName | string;
  className?: string;
}) {
  const Component = iconMap[name as IconName] ?? Sparkles;
  return <Component className={className} aria-hidden="true" />;
}
