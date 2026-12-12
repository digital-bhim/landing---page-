import type { Metadata } from "next";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your free digital marketing audit request has been prepared.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="thank-you-page min-h-screen">
      <header className="border-b border-navy/5 bg-[#F2F8FF]">
        <div className="site-container flex min-h-28 items-center justify-center py-3"><BrandLogo /></div>
      </header>
      <section className="site-container flex min-h-[calc(100vh-7rem)] items-center justify-center py-16">
        <div className="thank-you-card">
          <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-cyan text-navy shadow-xl shadow-cyan/20">
            <Check className="size-9 stroke-[3]" />
          </div>
          <p className="eyebrow mt-8">Request prepared</p>
          <h1 className="mt-3 text-4xl leading-tight font-extrabold tracking-[-0.05em] text-navy sm:text-6xl">Thank You for Taking the First Step.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted">
            Your details are ready to send through WhatsApp. If WhatsApp did not open, use the button below and I&apos;ll be happy to review your business.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="https://wa.me/966533783526" target="_blank" rel="noreferrer" className="primary-button">
              <MessageCircle className="size-5" /> Continue on WhatsApp
            </a>
            <Link href="/" className="outline-button"><ArrowLeft className="size-5" /> Back to Website</Link>
          </div>
          <div className="mt-10 rounded-2xl bg-light-blue p-5 text-sm leading-6 text-muted">
            <strong className="text-navy">What happens next?</strong> I&apos;ll review the information you shared and use it to identify relevant digital marketing opportunities for your business.
          </div>
        </div>
      </section>
    </main>
  );
}
