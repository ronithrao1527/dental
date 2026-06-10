import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "I used to dread the dentist. Here the team is so calm and gentle that my cleaning was genuinely relaxing. I actually look forward to my visits now.",
    name: "Amara Patel",
    detail: "Patient for 3 years",
  },
  {
    quote:
      "They explained everything clearly and never pushed unnecessary treatments. My teeth have never felt cleaner and my gums are healthier than ever.",
    name: "James Carter",
    detail: "Patient for 2 years",
  },
  {
    quote:
      "Bringing my kids here was effortless. The staff is patient and kind, and the clinic feels warm and welcoming rather than clinical.",
    name: "Lucia Romano",
    detail: "Family of four",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Testimonials
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Smiles our patients love to share
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <Quote className="size-8 text-accent-foreground/40" />
              <div className="mt-3 flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-semibold text-foreground">
                  {t.name}
                </p>
                <p className="text-xs text-muted-foreground">{t.detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
