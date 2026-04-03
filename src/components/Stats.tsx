import { TrendingUp, Users, Globe, Award } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "10,000+",
    label: "Teams Worldwide",
    description: "From startups to Fortune 500",
  },
  {
    icon: Globe,
    value: "190+",
    label: "Countries",
    description: "Global reach and compliance",
  },
  {
    icon: TrendingUp,
    value: "99.99%",
    label: "Uptime SLA",
    description: "Enterprise-grade reliability",
  },
  {
    icon: Award,
    value: "#1",
    label: "Rated Platform",
    description: "On G2 & Capterra in 2025",
  },
];

export default function Stats() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-950 py-20 sm:py-24"
      aria-labelledby="stats-heading"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-700/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-secondary-700/20 blur-3xl" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221.5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-100" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="stats-heading" className="sr-only">Platform statistics</h2>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="group text-center">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-brand-lg border border-white/10 bg-white/5 backdrop-blur-sm transition-all group-hover:border-white/20 group-hover:bg-white/10">
                  <Icon className="h-6 w-6 text-brand-300" />
                </div>
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-brand-200">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-brand-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
