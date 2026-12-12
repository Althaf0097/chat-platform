
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { features } from "@/constants/dashboard";
import FeatureCard from "@/components/dashboard/featureCard";

interface DashboardHomeProps {
  name: string;
  email: string;
}

export default function DashboardHome({
  name,
  email,
}: DashboardHomeProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-10 p-6 md:p-10">

      {/* Welcome Section */}
      <section>
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-400">
          <Sparkles size={15} />
          AI Powered Workspace
        </div>

        <h1 className="text-3xl font-bold text-white md:text-4xl">
          Welcome back, {name}!
        </h1>

        <p className="mt-3 text-slate-400">
          {email}
        </p>

        <p className="mt-2 text-slate-400">
          What would you like to do today?
        </p>
      </section>

      {/* Feature Cards */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            feature={feature}
          />
        ))}
      </section>

      {/* Workspace Section */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-lg font-semibold text-white">
          Your Workspace
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Your AI conversations and chat history will appear here.
        </p>

        <Link
          href="/chat"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-500"
        >
          Start a Conversation
          <ArrowRight size={16} />
        </Link>
      </section>

    </div>
  );
}
