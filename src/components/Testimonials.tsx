import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Nexus transformed how our team works. We shipped 40% faster in the first quarter after adopting it. The automation features alone saved us 20 hours per week.",
    name: "Sarah Chen",
    role: "VP of Engineering",
    company: "TechFlow",
    avatar: "SC",
    avatarBg: "bg-brand-500",
    rating: 5,
  },
  {
    quote:
      "The best project management tool we've ever used. The intuitive interface means zero learning curve, and the analytics help us make data-driven decisions.",
    name: "Marcus Rodriguez",
    role: "Product Director",
    company: "DesignCraft",
    avatar: "MR",
    avatarBg: "bg-secondary-500",
    rating: 5,
  },
  {
    quote:
      "Finally, a tool that grows with us. From 10 to 500 employees, Nexus scaled perfectly. The enterprise security features gave our CISO peace of mind.",
    name: "Aisha Patel",
    role: "CTO",
    company: "ScaleUp Inc.",
    avatar: "AP",
    avatarBg: "bg-accent-500",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-surface-dim py-20 sm:py-28"
      aria-labelledby="testimonials-heading"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-brand-100/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-secondary-100/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-accent-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-700">
            Testimonials
          </span>
          <h2
            id="testimonials-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Loved by{" "}
            <span className="bg-gradient-to-r from-accent-600 to-brand-600 bg-clip-text text-transparent">
              10,000+ teams
            </span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Don't just take our word for it. Here's what industry leaders say about Nexus.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="group relative flex flex-col rounded-brand-xl border border-slate-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              {/* Quote icon */}
              <Quote className="mb-4 h-8 w-8 text-brand-200" aria-hidden="true" />

              {/* Rating */}
              <div className="mb-3 flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warm-400 text-warm-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="flex-1 text-sm leading-relaxed text-slate-600">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${testimonial.avatarBg} text-sm font-bold text-white`}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-xs text-slate-500">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Company logos bar */}
        <div className="mt-16 text-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Trusted by leading companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {["Acme Corp", "Globex", "Initech", "Umbrella", "Wayne Ent.", "Stark Ind."].map(
              (company) => (
                <span
                  key={company}
                  className="text-lg font-bold tracking-tight text-slate-300 transition-colors hover:text-slate-500"
                >
                  {company}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
