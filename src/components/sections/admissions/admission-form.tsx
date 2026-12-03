"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";

const admissionSchema = z.object({
  studentName: z.string().trim().min(2, "Please enter the student's name."),
  parentName: z.string().trim().min(2, "Please enter the parent's name."),
  phone: z
    .string()
    .trim()
    .regex(/^[\d+\-\s()]{7,15}$/, "Please enter a valid phone number."),
  className: z.string().min(1, "Please select a class."),
  gender: z.string().min(1, "Please select gender."),
  message: z.string().trim().max(500, "Message is too long.").optional(),
});

type AdmissionFormData = z.infer<typeof admissionSchema>;

const fieldClasses =
  "mt-2 block w-full rounded-md border border-line bg-white px-4 text-base text-foreground placeholder:text-muted/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-red-600";

const inputClasses = `${fieldClasses} h-12`;
const textareaClasses = `${fieldClasses} py-3`;

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

function Field({ id, label, required, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-accent-ink">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function buildMessage(data: AdmissionFormData) {
  const lines = [
    "Assalam o Alaikum, I would like to enquire about admission.",
    "",
    `Student: ${data.studentName}`,
    `Parent / Guardian: ${data.parentName}`,
    `Class: ${data.className}`,
    `Gender: ${data.gender}`,
    `Phone: ${data.phone}`,
  ];

  if (data.message) {
    lines.push("", `Message: ${data.message}`);
  }

  return lines.join("\n");
}

export function AdmissionForm() {
  const { contact } = siteConfig;
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionSchema),
  });

  // No server is involved: this only opens WhatsApp with a pre-filled message.
  // The enquiry reaches the academy when the parent presses Send in WhatsApp.
  const onSubmit = (data: AdmissionFormData) => {
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
      buildMessage(data),
    )}`;

    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="admission-form"
      className="section-y scroll-mt-28 border-t border-line bg-surface"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Enquiry Form"
              title="Enquire About Admission"
              description="Share a few details and we will open WhatsApp with your message ready. Your enquiry is sent when you press Send in WhatsApp."
            />

            <div className="mt-10 border-t border-line pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">
                Prefer to talk?
              </p>
              <a
                href={`tel:+${contact.whatsapp}`}
                className="mt-2 inline-block font-serif text-2xl text-navy transition-colors hover:text-primary"
              >
                {contact.phone}
              </a>
              <p className="mt-1 text-sm text-muted">
                Call or WhatsApp for admission information.
              </p>
            </div>
          </div>

          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-lg border border-line bg-white p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="studentName"
                  label="Student name"
                  required
                  error={errors.studentName?.message}
                >
                  <input
                    id="studentName"
                    autoComplete="off"
                    placeholder="Enter student name"
                    aria-invalid={Boolean(errors.studentName)}
                    aria-describedby={
                      errors.studentName ? "studentName-error" : undefined
                    }
                    className={inputClasses}
                    {...register("studentName")}
                  />
                </Field>

                <Field
                  id="parentName"
                  label="Parent / guardian name"
                  required
                  error={errors.parentName?.message}
                >
                  <input
                    id="parentName"
                    autoComplete="name"
                    placeholder="Enter parent name"
                    aria-invalid={Boolean(errors.parentName)}
                    aria-describedby={
                      errors.parentName ? "parentName-error" : undefined
                    }
                    className={inputClasses}
                    {...register("parentName")}
                  />
                </Field>

                <Field
                  id="phone"
                  label="Phone number"
                  required
                  error={errors.phone?.message}
                >
                  <input
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="03XX XXXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className={inputClasses}
                    {...register("phone")}
                  />
                </Field>

                <Field
                  id="className"
                  label="Class"
                  required
                  error={errors.className?.message}
                >
                  <select
                    id="className"
                    aria-invalid={Boolean(errors.className)}
                    aria-describedby={
                      errors.className ? "className-error" : undefined
                    }
                    className={inputClasses}
                    {...register("className")}
                  >
                    <option value="">Select class</option>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i + 1} value={`Class ${i + 1}`}>
                        Class {i + 1}
                      </option>
                    ))}
                    <option value="Supplementary Preparation">
                      Supplementary Preparation
                    </option>
                  </select>
                </Field>

                <Field
                  id="gender"
                  label="Gender"
                  required
                  error={errors.gender?.message}
                  className="sm:col-span-2"
                >
                  <select
                    id="gender"
                    aria-invalid={Boolean(errors.gender)}
                    aria-describedby={errors.gender ? "gender-error" : undefined}
                    className={inputClasses}
                    {...register("gender")}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </Field>

                <Field
                  id="message"
                  label="Additional message"
                  error={errors.message?.message}
                  className="sm:col-span-2"
                >
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Any questions or additional information..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className={textareaClasses}
                    {...register("message")}
                  />
                </Field>
              </div>

              <Button type="submit" size="lg" className="mt-7 w-full">
                <MessageCircle size={18} aria-hidden="true" />
                Continue on WhatsApp
              </Button>

              <p className="mt-4 text-center text-xs leading-5 text-muted">
                * Required. This opens WhatsApp with your details filled in.
                Nothing is sent until you press Send there.
              </p>

              {whatsappUrl ? (
                <p
                  role="status"
                  className="mt-5 border-l-2 border-accent bg-paper p-4 text-sm leading-6 text-navy"
                >
                  WhatsApp should now be open with your message ready. Your
                  enquiry reaches the academy only after you press Send in
                  WhatsApp. WhatsApp did not open?{" "}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary underline underline-offset-4"
                  >
                    Open it here
                  </a>
                  .
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}