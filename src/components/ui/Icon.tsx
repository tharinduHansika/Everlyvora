import {
  Bed,
  CalendarHeart,
  HandHeart,
  Heart,
  House,
  Leaf,
  Music,
  Palette,
  ShieldCheck,
  Smile,
  Sofa,
  Sparkles,
  Sun,
  Trees,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/types";

/** Maps the icon names used in data files to Lucide icon components. */
const icons: Record<IconName, LucideIcon> = {
  home: House,
  handHeart: HandHeart,
  smile: Smile,
  sun: Sun,
  sparkles: Sparkles,
  users: Users,
  bed: Bed,
  utensils: UtensilsCrossed,
  sofa: Sofa,
  trees: Trees,
  palette: Palette,
  shield: ShieldCheck,
  heart: Heart,
  music: Music,
  leaf: Leaf,
  calendar: CalendarHeart,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden className={className} strokeWidth={1.75} />;
}
