import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  Compass,
  Lightbulb,
  Mail,
  Megaphone,
  MousePointerClick,
  PanelsTopLeft,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { AuditForm } from "@/components/audit-form";
import { BrandLogo } from "@/components/brand-logo";
import { SectionHeading } from "@/components/section-heading";

const benefits = [
  { icon: Search, title: "Discover Growth Opportunities", text: "Discover opportunities to improve your business's online presence." },
  { icon: Users, title: "Attract More Potential Customers", text: "Identify ways to reach and attract potential customers." },
  { icon: Megaphone, title: "Improve Your Advertising Strategy", text: "Learn how Meta Ads can help generate leads for your business." },
  { icon: Lightbulb, title: "Get Expert Marketing Insights", text: "Receive practical digital marketing recommendations." },
  { icon: Compass, title: "Personalized Growth Action Plan", text: "Get a personalized action plan with steps you can start implementing immediately." },
];

const audience = [
  "Small and medium-sized business owners",
  "Entrepreneurs looking to grow online",
  "Business owners who want more potential customers",
  "E-commerce businesses",
  "Service-based businesses",
  "Businesses interested in Facebook and Instagram advertising",
];

const steps = [
  { number: "01", title: "Submit Your Business Details", text: "Complete the short form with your business information." },
  { number: "02", title: "Business Analysis", text: "I review your business and identify digital marketing opportunities." },
  { number: "03", title: "Get Your Growth Plan", text: "Receive personalized digital marketing recommendations and practical next steps." },
];

const services = [
  { icon: PanelsTopLeft, title: "Meta Ads", text: "Reach potential customers through Facebook and Instagram advertising." },
  { icon: TrendingUp, title: "Digital Marketing", text: "Build a stronger online presence using strategic digital marketing." },
  { icon: Mail, title: "Email Marketing", text: "Build relationships with potential customers through effective email marketing." },
];

function AuditButton({ label = "Get My Free Marketing Audit", inverse = false }: { label?: string; inverse?: boolean }) {
  return (
    <a href="#audit-form" className={inverse ? "secondary-button" : "primary-button"}>
      {label} <ArrowDown className="size-5" />
    </a>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="relative z-20 border-b border-navy/5 bg-[#F2F8FF]">
        <div className="site-container flex min-h-28 items-center justify-center py-3">
          <BrandLogo />
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="site-container relative z-10 flex flex-col items-center py-20 text-center sm:py-28 lg:py-32">
          <div className="eyebrow-pill">
            <Sparkles className="size-4" /> AI-Powered Digital Marketing Strategy
          </div>
          <h1 className="mt-7 max-w-5xl text-[clamp(2.65rem,7vw,5.65rem)] leading-[0.98] font-extrabold tracking-[-0.065em] text-navy">
            Ready to <span className="text-cyan-dark">Grow Your Business</span> Online?
            <span className="mt-3 block">Get Your <span className="text-cyan-dark">Free Digital Marketing Audit!</span></span>
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 font-medium text-[#48566D] sm:text-xl sm:leading-9">
            Discover what&apos;s holding your business back online and get a personalized digital marketing plan to attract more customers and increase sales.
          </p>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Get expert insights into your business&apos;s online presence, marketing opportunities, and practical next steps to grow using AI-powered digital marketing.
          </p>
          <div className="mt-9"><AuditButton /></div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-bold tracking-wide text-[#56667D] sm:text-sm">
            <span>100% Free</span><span className="text-cyan">|</span><span>Personalized Business Analysis</span><span className="text-cyan">|</span><span>Practical Growth Plan</span>
          </div>
        </div>
      </section>

      <section className="border-y border-navy/5 bg-white py-14 sm:py-18">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-extrabold tracking-[-0.035em] text-navy sm:text-3xl">Smart Digital Marketing for Growing Businesses</h2>
            <p className="mt-4 leading-7 text-muted">Helping business owners discover better ways to reach potential customers through AI-powered digital marketing strategies.</p>
          </div>
          <div className="mx-auto mt-9 grid max-w-4xl gap-4 md:grid-cols-3">
            {[
              [Bot, "AI-Powered Strategies"],
              [BarChart3, "Data-Informed Marketing"],
              [Target, "Personalized Growth Plans"],
            ].map(([Icon, title]) => {
              const IconComponent = Icon as typeof Bot;
              return (
                <div key={title as string} className="trust-item">
                  <IconComponent className="size-5 text-cyan-dark" />
                  <span>{title as string}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-light-blue">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="relative mx-auto flex aspect-square w-full max-w-[430px] items-center justify-center">
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-navy to-[#123A66] shadow-2xl shadow-navy/20" />
            <div className="absolute inset-8 rounded-[2.2rem] border border-white/10" />
            <div className="relative text-center">
              <div className="mx-auto flex size-24 items-center justify-center rounded-3xl bg-cyan text-navy shadow-xl shadow-cyan/20">
                <MousePointerClick className="size-11" />
              </div>
              <p className="mt-7 text-sm font-bold tracking-[0.18em] text-cyan uppercase">Visibility needs strategy</p>
            </div>
            <div className="absolute -right-4 bottom-10 rounded-2xl border border-white/60 bg-white p-4 shadow-xl sm:-right-8">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-cyan/15"><TrendingUp className="size-5 text-cyan-dark" /></span>
                <div><p className="text-xs text-muted">Next step</p><p className="text-sm font-extrabold text-navy">Find the opportunity</p></div>
              </div>
            </div>
          </div>
          <div>
            <p className="eyebrow">The challenge</p>
            <h2 className="section-title max-w-2xl text-navy">Are You Struggling to Attract Customers Online?</h2>
            <div className="mt-7 space-y-5 text-lg leading-8 text-muted">
              <p className="font-bold text-navy">Having a business online is not enough.</p>
              <p>Without the right digital marketing strategy, you may be missing opportunities to reach potential customers and increase sales.</p>
            </div>
            <div className="mt-8"><AuditButton label="Discover My Opportunities" /></div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="site-container">
          <SectionHeading
            eyebrow="Your personalized audit"
            title="What Will You Get From Your Free Digital Marketing Audit?"
            description="Clear, practical insights designed around your business—not a generic checklist."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className={`benefit-card ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
                <div className="icon-box"><Icon className="size-6" /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space relative bg-navy text-white">
        <div className="navy-grid" />
        <div className="site-container relative z-10">
          <SectionHeading
            eyebrow="Built for ambitious owners"
            title="Is This Free Audit Right for Your Business?"
            description="This audit is designed for business owners who want a clearer, more strategic approach to online growth."
            light
          />
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
            {audience.map((item) => (
              <div key={item} className="audience-item">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-cyan text-navy"><Check className="size-4 stroke-[3]" /></span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-light-blue">
        <div className="site-container">
          <SectionHeading eyebrow="Simple and focused" title="How Does It Work?" description="Three straightforward steps from request to practical recommendations." />
          <div className="relative grid gap-6 lg:grid-cols-3">
            <div className="absolute top-12 right-[16.5%] left-[16.5%] hidden h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent lg:block" />
            {steps.map(({ number, title, text }) => (
              <article key={number} className="step-card">
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="site-container">
          <SectionHeading eyebrow="Marketing expertise" title="Digital Marketing Strategies to Help Your Business Grow" />
          <div className="grid gap-5 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <article key={title} className="service-card">
                <div className="icon-box"><Icon className="size-6" /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-cyan-dark">Included in your strategy <CheckCircle2 className="size-4" /></span>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center"><AuditButton /></div>
        </div>
      </section>

      <section className="px-4 pb-0 sm:px-6">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B1935] to-[#123C66] px-5 py-16 text-center text-white sm:px-12 sm:py-20">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-cyan text-navy"><Sparkles className="size-6" /></div>
          <h2 className="mx-auto mt-7 max-w-4xl text-3xl leading-tight font-extrabold tracking-[-0.045em] sm:text-5xl">Take the First Step Toward Growing Your Business Online.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">Request your free digital marketing audit and discover new opportunities to improve your online marketing.</p>
          <div className="mt-8"><AuditButton inverse /></div>
        </div>
      </section>

      <section className="form-section section-space">
        <div className="site-container max-w-4xl">
          <AuditForm />
        </div>
      </section>

      <footer className="border-t border-navy/10 bg-white">
        <div className="site-container flex flex-col items-center justify-between gap-4 py-8 text-center text-sm text-muted sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Bhim Tamang. All rights reserved.</p>
          <a href="https://wa.me/966533783526" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-bold text-navy transition hover:text-cyan-dark">
            WhatsApp: +966 53 378 3526 <ArrowRight className="size-4" />
          </a>
        </div>
      </footer>
    </main>
  );
}
