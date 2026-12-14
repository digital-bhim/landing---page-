"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, LoaderCircle, LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const auditSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  countryCode: z.string().min(2),
  whatsapp: z.string().trim().regex(/^[0-9\s()+-]{7,20}$/, "Please enter a valid WhatsApp number."),
  businessName: z.string().trim().min(2, "Please enter your business name."),
  mainGoal: z.string().min(1, "Please select your main goal."),
  consent: z.literal(true, { error: "Please confirm that I may contact you." }),
});

type AuditFormValues = z.infer<typeof auditSchema>;

const inputClass =
  "mt-2 w-full rounded-xl border border-[#D7E1EE] bg-white px-4 py-3.5 text-[15px] text-navy outline-none transition placeholder:text-[#98A2B3] focus:border-cyan focus:ring-4 focus:ring-cyan/10";

export function AuditForm() {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuditFormValues>({
    resolver: zodResolver(auditSchema),
    defaultValues: { countryCode: "+977", consent: true },
  });

  const onSubmit = (data: AuditFormValues) => {
    setSending(true);
    const message = [
      "Hello Bhim, I would like a free digital marketing audit.",
      "",
      `Name: ${data.fullName}`,
      `WhatsApp: ${data.countryCode} ${data.whatsapp}`,
      `Business: ${data.businessName}`,
      `Main goal: ${data.mainGoal}`,
    ].join("\n");

    window.open(`https://wa.me/966533783526?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    window.setTimeout(() => router.push("/thank-you"), 450);
  };

  const error = (message?: string) =>
    message ? <p className="mt-1.5 text-sm font-medium text-red-600">{message}</p> : null;

  return (
    <div id="audit-form" className="scroll-mt-8">
      <div className="form-card">
        <div className="mb-7 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-cyan/10 px-4 py-2 text-xs font-extrabold tracking-[0.14em] text-navy uppercase">
            <CheckCircle2 className="size-4 text-cyan-dark" /> Quick &amp; Free
          </span>
          <h2 className="text-3xl font-extrabold tracking-[-0.04em] text-navy sm:text-4xl">
            Request Your Free Audit
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-muted">
            Complete this short form. It takes less than one minute.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
          <label className="field-label">
            Full Name <span>*</span>
            <input {...register("fullName")} className={inputClass} placeholder="Your full name" autoComplete="name" />
            {error(errors.fullName?.message)}
          </label>

          <label className="field-label">
            Business Name <span>*</span>
            <input {...register("businessName")} className={inputClass} placeholder="Your business name" />
            {error(errors.businessName?.message)}
          </label>

          <fieldset>
            <legend className="field-label">WhatsApp Number <span>*</span></legend>
            <div className="grid grid-cols-[110px_1fr] gap-3">
              <select {...register("countryCode")} className={inputClass} aria-label="Country code">
                <option value="+977">+977</option>
                <option value="+966">+966</option>
                <option value="+971">+971</option>
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
              </select>
              <input {...register("whatsapp")} className={inputClass} placeholder="98XXXXXXXX" inputMode="tel" autoComplete="tel" />
            </div>
            {error(errors.whatsapp?.message)}
          </fieldset>

          <label className="field-label">
            Main Goal <span>*</span>
            <select {...register("mainGoal")} className={inputClass} defaultValue="">
              <option value="" disabled>Select your goal</option>
              <option>Get more customers</option>
              <option>Increase online sales</option>
              <option>Improve advertising</option>
              <option>Build an online presence</option>
            </select>
            {error(errors.mainGoal?.message)}
          </label>

          <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted sm:col-span-2">
            <input {...register("consent")} type="checkbox" className="mt-1 size-4 accent-[#35C6DC]" />
            <span>I agree that Bhim Tamang may contact me about my free audit.</span>
          </label>
          <div className="sm:col-span-2">{error(errors.consent?.message)}</div>

          <div className="sm:col-span-2">
            <button type="submit" disabled={sending} className="primary-button w-full disabled:cursor-wait disabled:opacity-70">
              {sending ? <LoaderCircle className="size-5 animate-spin" /> : <>Get My Free Audit <ArrowRight className="size-5" /></>}
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs leading-5 text-muted">
              <LockKeyhole className="size-3.5 text-cyan-dark" /> Your information stays private.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
