import { Braces, Bot, Calculator, FileCog, Link2, Search, Share2, Shuffle, type LucideIcon } from "lucide-react";
import type { ToolIcon } from "@/lib/tools";

const map: Record<ToolIcon, LucideIcon> = {
  braces: Braces,
  search: Search,
  link: Link2,
  bot: Bot,
  "file-cog": FileCog,
  share: Share2,
  shuffle: Shuffle,
  calculator: Calculator,
};

export default function ToolIconView({ icon, className }: { icon: ToolIcon; className?: string }) {
  const Icon = map[icon];
  return <Icon className={className} aria-hidden />;
}
