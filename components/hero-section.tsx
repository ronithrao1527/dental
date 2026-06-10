import Image from "next/image"
import { CalendarCheck, ShieldCheck, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
            <ShieldCheck className="size-4" />
            Gentle, judgment-free dental care
          </span>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            A calmer way to a healthier, brighter smile
          </h1>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Professional cleanings and preventive care in a relaxed,
            welcoming space. Our team takes the time to make every visit
            comfortable, clear, and stress-free.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              nativeButton={false}
              className="gap-2"
              render={
                <a href="#contact">
                  <CalendarCheck className="size-5" />
                  Book Appointment
                </a>
              }
            />
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<a href="#services">Explore Services</a>}
            />
          </div>
          <div className="mt-2 flex items-center gap-4">
            <div className="flex items-center gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Rated 4.9/5 by 1,200+ happy patients
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <Image
              src="/hero-dental.png"
              alt="A relaxed patient receiving a gentle dental cleaning in a bright, modern clinic"
              width={720}
              height={760}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-md sm:left-8">
            <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <ShieldCheck className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Pain-free promise
              </p>
              <p className="text-xs text-muted-foreground">
                Comfort-first appointments
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
