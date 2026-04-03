import { Target, Heart, Lightbulb, Rocket } from "lucide-react";
import { cn } from "../utils/cn";

const values = [
  {
    icon: Target,
    title: "Customer First",
    description: "Every decision starts with our customers. We obsess over their success and build what truly matters.",
    color: "brand",
  },
  {
    icon: Heart,
    title: "Craft & Quality",
    description: "We sweat the details. Every pixel, every interaction is designed to delight and empower teams.",
    color: "secondary",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description: "We push boundaries and embrace change. Our platform evolves alongside the way modern teams work.",
    color: "accent",
  },
  {
    icon: Rocket,
    title: "Ship & Iterate",
    description: "We believe in momentum. Ship fast, learn from real usage, and continuously improve.",
    color: "warm",
  },
];

const colorMap: Record<string, { bg: string; icon: string }> = {
  brand: { bg: "bg-brand-50", icon: "text-brand-600" },
  secondary: { bg: "bg-secondary-50", icon: "text-secondary-600" },
  accent: { bg: "bg-accent-50", icon: "text-accent-600" },
  warm: { bg: "bg-warm-50", icon: "text-warm-600" },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-white py-20 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: Content */}
          <div>
            <span className="inline-block rounded-full bg-warm-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-warm-700">
              About Us
            </span>
            <h2
              id="about-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Built by makers,{" "}
              <span className="bg-gradient-to-r from-warm-500 to-brand-600 bg-clip-text text-transparent">
                for makers
              </span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              We started Nexus because we were frustrated with bloated project management tools
              that slowed teams down instead of speeding them up. Our mission is simple:
              build the tool we always wished existed.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-500">
              Today, Nexus powers over 10,000 teams worldwide — from two-person startups
              to Fortune 500 enterprises. We're profitable, independent, and laser-focused
              on building the best project management platform on the planet.
            </p>

            {/* Quick stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { value: "2019", label: "Founded" },
                { value: "120+", label: "Team Members" },
                { value: "$0", label: "VC Funding" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-brand border border-slate-100 bg-slate-50/50 p-3 text-center">
                  <p className="text-xl font-extrabold text-slate-900">{stat.value}</p>
                  <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Values grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              const styles = colorMap[value.color];
              return (
                <div
                  key={value.title}
                  className="group rounded-brand-xl border border-slate-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
                >
                  <div
                    className={cn(
                      "mb-3 inline-flex h-10 w-10 items-center justify-center rounded-brand",
                      styles.bg
                    )}
                  >
                    <Icon className={cn("h-5 w-5", styles.icon)} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{value.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
