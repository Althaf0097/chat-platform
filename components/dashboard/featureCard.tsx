
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DashboardFeature } from "@/constants/dashboard";

interface FeatureCardProps {
  feature: DashboardFeature;
}

export default function FeatureCard({
  feature,
}: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <Link
      href={feature.href}
      className="group rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:border-blue-500/50 hover:bg-slate-800"
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        <Icon size={24} />
      </div>

      <h2 className="text-lg font-semibold text-white">
        {feature.title}
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        {feature.description}
      </p>

      <div className="mt-5 flex items-center gap-2 text-sm text-blue-400">
        Explore
        <ArrowRight
          size={16}
          className="transition group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}
