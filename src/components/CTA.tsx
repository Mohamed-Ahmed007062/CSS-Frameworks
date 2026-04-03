import { ArrowRight, Zap } from "lucide-react";

export default function CTA() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 py-20 sm:py-28"
      aria-labelledby="cta-heading"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-secondary-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-brand-400/15 blur-3xl" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.04%22%3E%3Cpath%20d%3D%22M0%200h20v20H0V0zm20%2020h20v20H20V20z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
          <Zap className="h-8 w-8 text-white" />
        </div>

        <h2
          id="cta-heading"
          className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"
        >
          Ready to transform how
          <br />
          your team works?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-brand-200">
          Join 10,000+ teams that already use Nexus to plan, build, and ship faster.
          Start your free trial today — no credit card required.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#"
            className="group inline-flex items-center gap-2.5 rounded-brand-lg bg-white px-8 py-4 text-base font-bold text-brand-700 shadow-lg transition-all hover:bg-brand-50 hover:shadow-xl active:scale-[0.98]"
          >
            Start Your Free Trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-brand-lg border border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/20"
          >
            Talk to Sales
          </a>
        </div>

        <p className="mt-8 text-sm text-brand-300">
          Free 14-day trial · No credit card · Cancel anytime
        </p>
      </div>
    </section>
  );
}
