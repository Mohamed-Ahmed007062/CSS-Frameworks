import { Check, X, Sparkles } from "lucide-react";
import { cn } from "../utils/cn";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started",
    price: "0",
    period: "forever",
    cta: "Get Started",
    ctaStyle: "outlined" as const,
    features: [
      { text: "Up to 5 team members", included: true },
      { text: "3 active projects", included: true },
      { text: "Basic analytics", included: true },
      { text: "Community support", included: true },
      { text: "Custom workflows", included: false },
      { text: "SSO & 2FA", included: false },
      { text: "API access", included: false },
    ],
  },
  {
    name: "Professional",
    description: "For growing teams that need more power",
    price: "29",
    period: "per user/month",
    cta: "Start Free Trial",
    ctaStyle: "filled" as const,
    popular: true,
    features: [
      { text: "Unlimited team members", included: true },
      { text: "Unlimited projects", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Priority support", included: true },
      { text: "Custom workflows", included: true },
      { text: "SSO & 2FA", included: true },
      { text: "API access", included: false },
    ],
  },
  {
    name: "Enterprise",
    description: "For large organizations with advanced needs",
    price: "79",
    period: "per user/month",
    cta: "Contact Sales",
    ctaStyle: "outlined" as const,
    features: [
      { text: "Unlimited everything", included: true },
      { text: "Custom integrations", included: true },
      { text: "Advanced analytics + AI", included: true },
      { text: "Dedicated support", included: true },
      { text: "Custom workflows", included: true },
      { text: "SSO, 2FA & SAML", included: true },
      { text: "Full API access", included: true },
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative bg-white py-20 sm:py-28"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-secondary-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-700">
            Pricing
          </span>
          <h2
            id="pricing-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Simple, transparent{" "}
            <span className="bg-gradient-to-r from-secondary-600 to-brand-600 bg-clip-text text-transparent">
              pricing
            </span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            No hidden fees. No surprises. Start free and scale as you grow.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-brand-xl border p-8 transition-all duration-300",
                plan.popular
                  ? "border-brand-200 bg-gradient-to-b from-brand-50/50 to-white shadow-brand-lg scale-[1.02] lg:scale-105"
                  : "border-slate-200 bg-white shadow-card hover:shadow-card-hover hover:-translate-y-1"
              )}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600 to-brand-700 px-4 py-1 text-xs font-bold text-white shadow-brand">
                    <Sparkles className="h-3.5 w-3.5" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Info */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-medium text-slate-500">$</span>
                  <span className="text-5xl font-extrabold tracking-tight text-slate-900">
                    {plan.price}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-400">{plan.period}</p>
              </div>

              {/* CTA */}
              <a
                href="#"
                className={cn(
                  "mb-8 block rounded-brand-lg py-3 text-center text-sm font-semibold transition-all active:scale-[0.98]",
                  plan.ctaStyle === "filled"
                    ? "bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-brand hover:shadow-brand-lg hover:brightness-110"
                    : "border border-slate-200 text-slate-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                )}
              >
                {plan.cta}
              </a>

              {/* Features List */}
              <ul className="space-y-3" role="list">
                {plan.features.map((feature) => (
                  <li
                    key={feature.text}
                    className={cn(
                      "flex items-start gap-3 text-sm",
                      feature.included ? "text-slate-700" : "text-slate-400"
                    )}
                  >
                    {feature.included ? (
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-500" />
                    ) : (
                      <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-300" />
                    )}
                    {feature.text}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Money-back guarantee */}
        <p className="mt-12 text-center text-sm text-slate-400">
          All paid plans include a 14-day free trial. No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  );
}
