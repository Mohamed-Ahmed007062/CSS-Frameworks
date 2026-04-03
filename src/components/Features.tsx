import {
  LayoutDashboard,
  GitBranch,
  BarChart3,
  Users,
  Lock,
  Puzzle,
} from "lucide-react";
import { cn } from "../utils/cn";

const features = [
  {
    icon: LayoutDashboard,
    title: "Intuitive Dashboards",
    description:
      "Visualize project health at a glance with customizable dashboards and real-time data widgets.",
    color: "brand" as const,
  },
  {
    icon: GitBranch,
    title: "Workflow Automation",
    description:
      "Automate repetitive tasks with smart rules and triggers. Save hours every week on manual work.",
    color: "secondary" as const,
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Track velocity, burndown, and team performance with beautiful, actionable reports.",
    color: "accent" as const,
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Real-time editing, comments, and mentions keep everyone aligned and in the loop.",
    color: "brand" as const,
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "SOC 2 compliant with SSO, 2FA, audit logs, and granular permission controls.",
    color: "secondary" as const,
  },
  {
    icon: Puzzle,
    title: "200+ Integrations",
    description:
      "Connect with Slack, GitHub, Figma, Jira, and hundreds more tools your team already uses.",
    color: "accent" as const,
  },
];

const colorStyles = {
  brand: {
    bg: "bg-brand-50",
    icon: "text-brand-600",
    border: "group-hover:border-brand-200",
    glow: "group-hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.15)]",
  },
  secondary: {
    bg: "bg-secondary-50",
    icon: "text-secondary-600",
    border: "group-hover:border-secondary-200",
    glow: "group-hover:shadow-[0_0_30px_-5px_rgba(14,165,233,0.15)]",
  },
  accent: {
    bg: "bg-accent-50",
    icon: "text-accent-600",
    border: "group-hover:border-accent-200",
    glow: "group-hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.15)]",
  },
};

export default function Features() {
  return (
    <section
      id="features"
      className="relative bg-white py-20 sm:py-28"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
            Features
          </span>
          <h2
            id="features-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-brand-600 to-secondary-500 bg-clip-text text-transparent">
              ship faster
            </span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Powerful features designed to streamline your workflow and help your team
            deliver exceptional results, every time.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const styles = colorStyles[feature.color];
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className={cn(
                  "group relative rounded-brand-xl border border-slate-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1",
                  styles.border,
                  styles.glow
                )}
              >
                <div
                  className={cn(
                    "mb-4 inline-flex h-12 w-12 items-center justify-center rounded-brand",
                    styles.bg
                  )}
                >
                  <Icon className={cn("h-6 w-6", styles.icon)} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {feature.description}
                </p>
                <div
                  className={cn(
                    "mt-4 inline-flex items-center text-sm font-semibold transition-colors",
                    styles.icon
                  )}
                >
                  Learn more →
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
