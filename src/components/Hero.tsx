import { ArrowRight, Play, Star, Shield, Users } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 via-white to-white"
      aria-labelledby="hero-heading"
    >
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-brand-200/30 to-secondary-200/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-accent-200/20 to-brand-200/10 blur-3xl" />
        <div className="absolute left-1/2 top-20 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-gradient-to-b from-warm-200/15 to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pb-32 lg:pt-28">
        <div className="text-center">
          {/* Badge */}
          <div className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500"></span>
            </span>
            New: AI-powered workflow automation is here
          </div>

          {/* Heading */}
          <h1
            id="hero-heading"
            className="animate-slide-up mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Build projects{" "}
            <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-secondary-500 bg-clip-text text-transparent">
              without limits
            </span>
          </h1>

          {/* Subtitle */}
          <p className="animate-slide-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl" style={{ animationDelay: "0.1s" }}>
            Nexus brings your teams, tools, and workflows together in one powerful platform.
            Plan, track, and deliver with confidence — from idea to launch.
          </p>

          {/* CTA Buttons */}
          <div className="animate-slide-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: "0.2s" }}>
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2.5 rounded-brand-lg bg-gradient-to-r from-brand-600 to-brand-700 px-7 py-3.5 text-base font-semibold text-white shadow-brand-lg transition-all hover:shadow-brand-lg hover:brightness-110 active:scale-[0.98]"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#"
              className="group inline-flex items-center gap-2.5 rounded-brand-lg border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition-all hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
            >
              <Play className="h-4 w-4 text-brand-500" />
              Watch Demo
            </a>
          </div>

          {/* Social Proof */}
          <div className="animate-slide-up mt-12 flex flex-col items-center gap-6" style={{ animationDelay: "0.3s" }}>
            {/* Avatar stack */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {["bg-brand-500", "bg-secondary-500", "bg-accent-500", "bg-warm-500", "bg-brand-400"].map((bg, i) => (
                  <div
                    key={i}
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${bg} ring-2 ring-white text-[11px] font-bold text-white`}
                  >
                    {["JD", "SK", "MR", "AL", "TN"][i]}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-warm-400 text-warm-400" />
                ))}
              </div>
              <span className="text-sm font-medium text-slate-600">4.9/5 from 2,400+ reviews</span>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5" />
                SOC 2 Compliant
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5" />
                GDPR Ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                10K+ Teams
              </span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div
            className="animate-slide-up relative mx-auto mt-16 max-w-5xl"
            style={{ animationDelay: "0.4s" }}
            aria-hidden="true"
          >
            <div className="overflow-hidden rounded-brand-xl border border-slate-200/80 bg-white shadow-card-hover">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-warm-400" />
                  <div className="h-3 w-3 rounded-full bg-accent-400" />
                </div>
                <div className="ml-2 flex-1 rounded-md bg-white px-3 py-1 text-xs text-slate-400 border border-slate-200">
                  app.nexus.io/dashboard
                </div>
              </div>
              {/* Dashboard content mockup */}
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    { label: "Active Projects", value: "24", change: "+12%", color: "brand" },
                    { label: "Team Members", value: "148", change: "+8%", color: "secondary" },
                    { label: "Tasks Completed", value: "1,847", change: "+23%", color: "accent" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-brand border border-slate-100 bg-slate-50/50 p-4">
                      <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                      <p className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</p>
                      <span className={`mt-1 inline-block text-xs font-semibold text-${stat.color}-600`}>
                        {stat.change} this month
                      </span>
                    </div>
                  ))}
                </div>
                {/* Chart area */}
                <div className="mt-4 rounded-brand border border-slate-100 bg-gradient-to-br from-brand-50/30 to-secondary-50/20 p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">Project Progress</span>
                    <span className="text-xs text-slate-400">Last 7 days</span>
                  </div>
                  <div className="flex items-end gap-2 h-24">
                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-brand-500 to-brand-400 opacity-80 transition-all hover:opacity-100" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Glow effect behind card */}
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-r from-brand-200/40 via-secondary-200/30 to-accent-200/20 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
