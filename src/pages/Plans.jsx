import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CalendarDays, Infinity, LockKeyhole, MapPin, MessageCircle, Router, Wrench, Home, Layers } from "lucide-react";
import { PlansHero } from "@/components/plans/PlansHero";
import { PlanCard } from "@/components/plans/PlanCard";
import { RouterSection } from "@/components/plans/RouterSection";
import EnterpriseConnectivity from "@/components/plans/EnterpriseConnectivity";
import WhyChooseFibrehood from "@/components/plans/WhyChooseFibrehood";
import { WA_INTENTS } from "@/data/site";
import { PLANS, ACTIVATION_FEES } from "@/data/plans";

const orderPlans = (segment) => PLANS
  .filter((plan) => plan.segment === segment)
  .sort((a, b) => a.displayOrder - b.displayOrder);

const HOME_BENEFITS = [
  { icon: Infinity, label: "Unlimited data" },
  { icon: Wrench, label: "Free installation" },
  { icon: Router, label: "Router included" },
  { icon: LockKeyhole, label: "No lock-in" },
];

const BILLING_DETAILS = [
  { icon: CalendarDays, title: "Month-to-month", copy: "No long-term contract, so you stay flexible." },
  { icon: Layers, title: "One-time activation", copy: `Home from US$${ACTIVATION_FEES.home}; business fees are shown on each plan.` },
  { icon: MapPin, title: "Confirmed at your address", copy: "Final pricing and availability are checked before you connect." },
];

export default function Plans() {
  const navigate = useNavigate();
  const startSignup = (planId = "smart-home-connect") => {
    navigate(`/signup?plan=${encodeURIComponent(planId)}`);
  };
  const homePlans = orderPlans("home");
  const businessPlans = orderPlans("business");

  return (
    <>
      <PlansHero />

      <section id="home-fibre" className="scroll-mt-16 bg-paper pb-14 pt-12 sm:pb-16 sm:pt-10">
        <div className="container-lattice">
          <ul aria-label="Home plan benefits" className="grid grid-cols-2 gap-y-5 border-b border-line pb-8 md:grid-cols-4 md:gap-0">
            {HOME_BENEFITS.map(({ icon: Icon, label }, index) => (
              <li key={label} className={index > 0 ? "md:border-l md:border-line" : ""}>
                <div className="flex items-center gap-3 md:justify-center">
                  <Icon className="h-6 w-6 shrink-0 text-signal" strokeWidth={1.8} aria-hidden="true" />
                  <span className="text-sm font-semibold text-signal sm:text-base">{label}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-loop/20 text-signal">
              <Home className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-signal sm:text-3xl">Home fibre</h2>
              <p className="mt-1 text-sm text-ink-soft sm:text-base">Reliable fibre for streaming, work, study and everyday life.</p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homePlans.map((plan) => <PlanCard key={plan.id} plan={plan} catalog onSelectPackage={startSignup} />)}
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
            <p className="text-sm leading-relaxed text-ink-soft">
              One-time activation fee from US${ACTIVATION_FEES.home} when you subscribe.
            </p>
            <a href={WA_INTENTS.connect()} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-signal px-5 text-sm font-semibold text-signal transition-colors hover:bg-signal hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Questions? Chat on WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="business" className="scroll-mt-16 bg-paper py-6 sm:py-8">
        <span id="sme-fibre" className="relative -top-20 block" aria-hidden="true" />
        <div className="container-lattice">
          <div
            className="relative overflow-hidden rounded-[1.5rem] bg-signal-deep text-paper sm:rounded-[1.75rem]"
            style={{
              backgroundImage: "linear-gradient(100deg, rgba(7,34,72,.97) 0%, rgba(7,34,72,.92) 36%, rgba(7,34,72,.58) 100%), url('/images/plans/business-fibre-bg-candidate-2.webp')",
              backgroundPosition: "center 62%",
              backgroundSize: "cover",
            }}
          >
            <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.82fr_2.25fr] lg:items-center lg:gap-8 lg:p-8">
              <div className="max-w-sm">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-loop">Business fibre</p>
                <h2 className="mt-3 font-heading text-3xl font-bold leading-[1.04] tracking-tight text-paper sm:text-4xl">Symmetric fibre for growing teams.</h2>
                <p className="mt-3 text-sm leading-relaxed text-paper/85 sm:text-base">
                  Choose a plan for your office, your team and the way you work.
                </p>
                <p className="mt-4 text-xs font-semibold text-paper/75">Month-to-month · Up to 15 users</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {businessPlans.map((plan) => <PlanCard key={plan.id} plan={plan} catalog onSelectPackage={startSignup} />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnterpriseConnectivity variant="plans" imageSrc="/images/plans/enterprise-connectivity.webp" onTalkToSolutionsTeam={() => window.open(WA_INTENTS.enterprise(), "_blank", "noopener,noreferrer")} />
      <WhyChooseFibrehood />
      <RouterSection />

      <section id="contract-billing" className="scroll-mt-16 bg-paper py-12 sm:py-14">
        <div className="container-lattice">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-signal sm:text-3xl">Contract &amp; billing</h2>
          <div className="mt-5 grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {BILLING_DETAILS.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="flex gap-4 py-5 md:px-5 md:py-4 first:md:pl-0 last:md:pr-0">
                <Icon className="mt-0.5 h-7 w-7 shrink-0 text-loop" strokeWidth={1.8} aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-base font-bold text-signal">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-loop py-10 text-signal sm:py-12" style={{ backgroundImage: "linear-gradient(90deg, rgba(255,204,0,.48), rgba(255,204,0,.18)), url('/images/plans/coverage-cta-bg-candidate-1.webp')", backgroundPosition: "center", backgroundSize: "cover" }}>
        <div className="container-lattice relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="font-heading text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-5xl">Found your plan?</h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link to="/coverage" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-signal px-6 text-sm font-bold text-paper transition-colors hover:bg-signal-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:w-auto">
              Check coverage <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={WA_INTENTS.connect()} target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-signal/50 px-6 text-sm font-bold text-signal transition-colors hover:bg-signal/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:w-auto">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
