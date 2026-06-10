import {
  Sparkles,
  Stethoscope,
  Smile,
  ShieldCheck,
  Baby,
  Syringe,
} from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "Routine Cleanings",
    description:
      "Gentle scaling and polishing to remove plaque and keep your gums healthy between visits.",
  },
  {
    icon: ShieldCheck,
    title: "Preventive Care",
    description:
      "Exams, fluoride treatments, and sealants that stop small issues before they start.",
  },
  {
    icon: Smile,
    title: "Teeth Whitening",
    description:
      "Safe, enamel-friendly whitening for a naturally brighter, confident smile.",
  },
  {
    icon: Stethoscope,
    title: "Deep Cleaning",
    description:
      "Targeted periodontal therapy to treat gum disease and restore healthy tissue.",
  },
  {
    icon: Baby,
    title: "Family Dentistry",
    description:
      "Calm, patient care for every age, from a child's first visit to senior care.",
  },
  {
    icon: Syringe,
    title: "Gentle Fillings",
    description:
      "Tooth-colored restorations placed with comfort-focused, minimally invasive techniques.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-muted/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Services
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Thoughtful care for every smile
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            From routine cleanings to preventive treatments, we focus on
            keeping your visits simple, comfortable, and effective.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
