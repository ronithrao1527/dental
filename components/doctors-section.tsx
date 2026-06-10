import Image from "next/image"

const doctors = [
  {
    name: "Dr. Marcus Reed",
    role: "Lead Dentist, DDS",
    image: "/doctor-1.png",
    bio: "15+ years making nervous patients feel completely at ease.",
  },
  {
    name: "Dr. Elena Hart",
    role: "Restorative Dentist, DMD",
    image: "/doctor-2.png",
    bio: "Specialist in gentle fillings and natural-looking restorations.",
  },
  {
    name: "Sophie Lin",
    role: "Dental Hygienist, RDH",
    image: "/doctor-3.png",
    bio: "Known for the most thorough yet comfortable cleanings around.",
  },
]

export function DoctorsSection() {
  return (
    <section id="doctors" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Meet the Team
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Caring professionals you can trust
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Our experienced, friendly team is dedicated to gentle care and
            clear, honest guidance at every appointment.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src={doctor.image || "/placeholder.svg"}
                  alt={`Portrait of ${doctor.name}`}
                  width={400}
                  height={500}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground">
                  {doctor.name}
                </h3>
                <p className="text-sm font-medium text-primary">
                  {doctor.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {doctor.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
