import React from "react";
import { Check } from "lucide-react";
import { ACTIVATION_FEES } from "@/data/plans";

const INCLUSIONS = [
  "Free installation",
  `One-time activation from US$${ACTIVATION_FEES.home}`,
  "Wi-Fi router included",
];

export function RouterSection() {
  return (
    <section className="bg-paper py-12 sm:py-16">
      <div className="container-lattice grid items-center gap-7 lg:grid-cols-[0.9fr_1.25fr_1fr] lg:gap-10">
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-signal sm:text-3xl">What you get</h2>
          <ul className="mt-4 space-y-3 border-t border-line pt-4">
            {INCLUSIONS.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-semibold text-ink">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-loop text-signal">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto grid aspect-[1.3] w-full max-w-lg place-items-center bg-contain bg-center bg-no-repeat p-5 sm:p-8 lg:max-w-none" style={{ backgroundImage: "url('/images/plans/router-stage-candidate-2.webp')" }}>
          <img src="/images/fibrehood-router.png" alt="Wi-Fi router supplied with a Fibrehood home plan" loading="lazy" className="relative z-10 h-full max-h-64 w-full object-contain" />
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-soft">Included with your plan</p>
          <h2 className="mt-3 font-heading text-2xl font-bold leading-tight tracking-tight text-signal sm:text-3xl">
            Your Fibrehood router, ready to connect your home.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
            A free-to-use Wi-Fi router comes with every plan. It stays Fibrehood&apos;s property, and it&apos;s yours to use while you&apos;re connected.
          </p>
        </div>
      </div>
    </section>
  );
}

export default RouterSection;
