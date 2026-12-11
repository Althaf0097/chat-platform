
import Link from "next/link";
import {
  MessageSquare,
  Users,
  CreditCard,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const features = [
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

export default function DashboardHome({
//   name,
  email,
}: {
  name: string;
  email: string;
}) {
  return (
    <div className="mx-auto max-w-6xl space-y-10 p-6 md:p-10">

      <section>
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-400">
          <Sparkles size={15} />
          AI Powered Workspace
        </div>

        <h1 className="text-3xl font-bold text-white md:text-4xl">
            Welcome to your workspace!
        </h1>
        <p className="mt-3 text-slate-400">
          {email}
        </p>

        <p className="mt-2 text-slate-400">
          What would you like to do today?
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <Link
              key={feature.title}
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
        })}
      </section>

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
