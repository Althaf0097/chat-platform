
import {
  MessageSquare,
  Users,
  CreditCard,
  type LucideIcon,
} from "lucide-react";

export interface DashboardFeature {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export const features: DashboardFeature[] = [
  {
    title: "Chat with AI",
    description: "Ask questions and get intelligent responses.",
    href: "/chat",
    icon: MessageSquare,
  },
  {
    title: "Chat with Friends",
    description: "Connect and communicate with other users.",
    href: "/friends",
    icon: Users,
  },
  {
    title: "Subscription",
    description: "Manage your plan and usage.",
    href: "/subscription",
    icon: CreditCard,
  },
];
