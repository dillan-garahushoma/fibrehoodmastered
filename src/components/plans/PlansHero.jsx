import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export function PlansHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="plans-heading" className="relative isolate overflow-hidden bg-paper text-signal">
      <img src="/images/plans/family-connectivity.webp" alt="" aria-hidden="true" loading="eager" className="absolute inset-0 -z-10 h-full w-full object-cover object-[58%_42%] md:object-[62%_40%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-signal/85 via-signal/62 to-signal-deep/90 md:bg-gradient-to-r md:from-signal-deep/95 md:via-signal-deep/78 md:to-signal-deep/8" />
      <div className="container-lattice relative flex min-h-[calc(100svh-4.5rem)] items-center py-10 sm:min-h-[calc(100svh-3.5rem)] md:pb-8 md:pt-16">
        <motion.div
          className="w-full max-w-[35rem]"
          initial={reduceMotion ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-loop before:h-px before:w-5 before:bg-loop">Fibre Connect</p>
          <h1 id="plans-heading" className="mt-4 max-w-[34rem] font-heading text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-paper sm:text-5xl lg:text-[3.65rem]">
            Fibre plans for every home and business
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/90 sm:text-lg">
            Fast, reliable and affordable fibre internet, built to keep you connected at home, at work and beyond.
          </p>
          <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link to="/coverage" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-loop px-6 text-sm font-bold text-signal transition-colors hover:bg-loop-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:w-auto">
              Check coverage <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href="#home-fibre" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-paper/80 px-5 text-sm font-semibold text-paper transition-colors hover:bg-paper/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:w-auto">
              <ChevronDown className="h-4 w-4" aria-hidden="true" /> Explore plans
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PlansHero;
