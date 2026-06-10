"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import emailjs from "@emailjs/browser";

const contactDetails = [
  { icon: MapPin, label: "Visit us", value: "Kazipet,Siddartha Nagar,Fatima Nagar" },
  { icon: Phone, label: "Call us", value: "9440130874" },
  { icon: Mail, label: "Email us", value: "hello@lumieredental.com" },
  { icon: Clock, label: "Hours", value: "Mon–sat, 8am–6pm" },
]

const doctorOptions = [
  "Dr. Marcus Reed — Lead Dentist",
  "Dr. Elena Hart — Restorative Dentist",
  "Sophie Lin — Dental Hygienist",
  "No preference",
]

const timeSlots = [
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
]

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    const patientMessage =
        (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const patientName =
        (form.elements.namedItem("name") as HTMLInputElement).value;

    const patientEmail =
        (form.elements.namedItem("email") as HTMLInputElement).value;

    const doctorName =
        (form.elements.namedItem("doctor") as HTMLSelectElement).value;

    const appointmentDate =
        (form.elements.namedItem("date") as HTMLInputElement).value;

    const appointmentTime =
        (form.elements.namedItem("time") as HTMLInputElement).value;

    // Generate random 5-digit numeric appointment ID
    const appointmentId = Math.floor(
        10000 + Math.random() * 90000
    ).toString();

    const templateParams = {
      patient_name: patientName,
      patient_email: patientEmail,
      doctor_name: doctorName,
      appointment_date: appointmentDate,
      appointment_time: appointmentTime,
      appointment_id: appointmentId,
      message: patientMessage,

      clinic_name: "Lumiere Dental Clinic",
      clinic_phone: "(555) 018-2470",
      clinic_email: "hello@lumieredental.com",
      clinic_address: "24 Linden Avenue, Suite 100, Portland",
    };

    console.log("Sending Email:", templateParams);

    try {
      await emailjs.send(
          "service_6sl4pe8",
          "template_k4triep",
          templateParams,
          "i29RsPOtYPkBrvxWK"
      );

      await emailjs.send(
          "service_6sl4pe8",
          "template_cn7im2y",
          templateParams,
          "i29RsPOtYPkBrvxWK"
      );

      console.log("Email sent successfully!");
      setSubmitted(true);

      form.reset();
      setSelectedSlot(null);
    } catch (error: any) {
      console.log("FULL ERROR:", error);
      console.log("STATUS:", error.status);
      console.log("TEXT:", error.text);

      alert(`Error: ${error.text}`);
    }
  }

  return (
      <section id="contact" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <div className="grid lg:grid-cols-2">
              <div className="bg-primary p-8 text-primary-foreground md:p-12">
                <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                  Book your cleaning today
                </h2>
                <p className="mt-4 max-w-sm text-pretty leading-relaxed text-primary-foreground/80">
                  Send us a message and our front desk will confirm your
                  appointment within one business day. No pressure, ever.
                </p>

                <ul className="mt-10 space-y-6">
                  {contactDetails.map((item) => (
                      <li key={item.label} className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15">
                      <item.icon className="size-5" />
                    </span>
                        <div>
                          <p className="text-xs uppercase tracking-wide text-primary-foreground/70">
                            {item.label}
                          </p>
                          <p className="text-sm font-medium">{item.value}</p>
                        </div>
                      </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 md:p-12">
                {submitted ? (
                    <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                      <CheckCircle2 className="size-14 text-primary" />
                      <h3 className="text-2xl font-semibold text-foreground">
                        Thank you!
                      </h3>
                      <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
                        Your request has been received. We&apos;ll be in touch
                        shortly to confirm your appointment.
                      </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                          <label htmlFor="name" className="text-sm font-medium text-foreground">
                            Full name
                          </label>
                          <input
                              id="name"
                              name="name"
                              type="text"
                              required
                              placeholder="Jane Doe"
                              className="rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-ring/40 transition placeholder:text-muted-foreground focus:ring-2"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label htmlFor="phone" className="text-sm font-medium text-foreground">
                            Phone
                          </label>
                          <input
                              id="phone"
                              name="phone"
                              type="tel"
                              required
                              placeholder="(555) 000-0000"
                              className="rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-ring/40 transition placeholder:text-muted-foreground focus:ring-2"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium text-foreground">
                          Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            placeholder="jane@example.com"
                            className="rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-ring/40 transition placeholder:text-muted-foreground focus:ring-2"
                        />
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                          <label htmlFor="doctor" className="text-sm font-medium text-foreground">
                            Preferred dentist
                          </label>
                          <select
                              id="doctor"
                              name="doctor"
                              required
                              defaultValue=""
                              className="rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-ring/40 transition focus:ring-2"
                          >
                            <option value="" disabled>
                              Select a dentist
                            </option>
                            {doctorOptions.map((doc) => (
                                <option key={doc} value={doc}>
                                  {doc}
                                </option>
                            ))}
                          </select>
                        </div>
                        <div className="flex flex-col gap-2">
                          <label htmlFor="date" className="text-sm font-medium text-foreground">
                            Preferred date
                          </label>
                          <input
                              id="date"
                              name="date"
                              type="date"
                              required
                              className="rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-ring/40 transition focus:ring-2"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="time" className="text-sm font-medium text-foreground">
                          Available time slot
                        </label>
                        <select
                            id="time"
                            name="time"
                            required
                            value={selectedSlot ?? ""}
                            onChange={(e) => setSelectedSlot(e.target.value)}
                            className="rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-ring/40 transition focus:ring-2"
                        >
                          <option value="" disabled>
                            Select a time slot
                          </option>
                          {timeSlots.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="message" className="text-sm font-medium text-foreground">
                          How can we help?
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            placeholder="I'd like to schedule a routine cleaning..."
                            className="resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-ring/40 transition placeholder:text-muted-foreground focus:ring-2"
                        />
                      </div>
                      <Button type="submit" size="lg" className="mt-1" disabled={!selectedSlot}>
                        {selectedSlot ? "Request Appointment" : "Select a time slot"}
                      </Button>
                    </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}
