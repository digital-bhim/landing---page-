import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Compass,
  Sparkles,
  Target,
} from "lucide-react";
import { AuditForm } from "@/components/audit-form";
import { BrandLogo } from "@/components/brand-logo";

const benefits = [
  {
    icon: BarChart3,
    title: "Find Growth Opportunities",
    text: "See what you can improve to attract more customers online.",
  },
  {
    icon: Target,
    title: "Improve Your Marketing",
    text: "Get practical advice for Meta Ads and digital marketing.",
  },
  {
    icon: Compass,
    title: "Get a Clear Action Plan",
    text: "Know the next steps to grow your business online.",
  },
];

const steps = [
  ["01", "Share your details"],
  ["02", "I review your business"],
  ["03", "Get practical recommendations"],
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="relative z-20 border-b border-navy/5 bg-[#F2F8FF]">
        <div className="site-container flex min-h-24 items-center justify-center py-2">
          <BrandLogo />
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="site-container relative z-10 flex flex-col items-center py-16 text-center sm:py-20 lg:py-24">
          <div className="eyebrow-pill">
            <Sparkles className="size-4" /> AI-Powered Digital Marketing
          </div>

          <h1 className="mt-7 max-w-5xl text-[clamp(2.65rem,7vw,5.5rem)] leading-[0.98] font-extrabold tracking-[-0.065em] text-navy">
            Ready to <span className="text-cyan-dark">Grow Your Business</span> Online?
          </h1>

          <p className="mt-6 max-w-4xl text-[clamp(1.55rem,4vw,3.1rem)] leading-[1.08] font-extrabold tracking-[-0.045em] text-navy">
            Get Your <span className="text-cyan-dark">Free Digital Marketing Audit!</span>
          </p>

          <p className="mt-7 max-w-2xl text-base leading-7 font-medium text-[#48566D] sm:text-lg sm:leading-8">
            Discover what is holding your business back and get clear steps to attract more customers online.
          </p>

          <a href="#audit-form" className="primary-button mt-8">
            Get My Free Audit <ArrowDown className="size-5" />
          </a>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-bold text-[#56667D] sm:text-sm">
            {["100% Free", "Personalized", "Practical Action Plan"].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-cyan-dark" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-navy/5 bg-white py-12 sm:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">What you receive</p>
            <h2 className="text-3xl font-extrabold tracking-[-0.045em] text-navy sm:text-4xl">
              Simple Insights to Help You Grow
            </h2>
          </div>

          <div className="mx-auto mt-9 grid max-w-5xl gap-4 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article key={title} className="benefit-card">
                <div className="icon-box"><Icon className="size-6" /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-navy py-12 text-white sm:py-16">
        <div className="navy-grid" />
        <div className="site-container relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-cyan text-navy">
              <Bot className="size-6" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">How It Works</h2>
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl gap-3 md:grid-cols-3">
            {steps.map(([number, title]) => (
              <div key={number} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan font-extrabold text-navy">{number}</span>
                <p className="text-sm font-bold text-white/90">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="form-section py-16 sm:py-20">
        <div className="site-container max-w-4xl">
          <AuditForm />
        </div>
      </section>

      <footer className="border-t border-navy/10 bg-white">
        <div className="site-container flex flex-col items-center justify-between gap-4 py-7 text-center text-sm text-muted sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Bhim Tamang. All rights reserved.</p>
          <a href="https://wa.me/966533783526" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-bold text-navy transition hover:text-cyan-dark">
            WhatsApp: +966 53 378 3526 <ArrowRight className="size-4" />
          </a>
        </div>
      </footer>
    </main>
  );
}
