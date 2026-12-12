import { motion } from "framer-motion";
import {
  Building2,
  Check,
  House,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatSpeed, PLAN_CATEGORIES } from "@/data/plans";
import { SIGNUP_PLANS } from "@/components/signup/signup-data";

function formatPlanPrice(plan) {
  return `${plan.currency === "USD" ? "US$" : "$"}${plan.price}`;
}

export function PricingPlanToggle({
  category,
  onSelectCategory,
  selectedPlanId,
  onSelectPlan,
  reduceMotion,
}) {
  const plans = SIGNUP_PLANS.filter((plan) => plan.segment === category);

  return (
    <section className="signup-step signup-step--plans" aria-label="Choose a plan">
      <fieldset className="signup-category-switch">
        <legend className="signup-visually-hidden">Connection type</legend>
        {PLAN_CATEGORIES.map((item) => {
          const Icon = item.id === "home" ? House : Building2;
          return (
            <label
              key={item.id}
              className="signup-category-switch__button"
              data-selected={category === item.id}
            >
              <input
                className="signup-visually-hidden"
                type="radio"
                name="planCategory"
                value={item.id}
                checked={category === item.id}
                onChange={() => onSelectCategory(item.id)}
              />
              {category === item.id && <motion.span layoutId={reduceMotion ? undefined : "signup-category-selection"} className="signup-category-switch__surface" transition={reduceMotion ? { duration: 0 } : { type: "spring", damping: 30, stiffness: 400, mass: 0.85 }} />}
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>{item.label}</span>
            </label>
          );
        })}
      </fieldset>

      <fieldset className="signup-plan-list">
        <legend className="signup-visually-hidden">
          {category === "home" ? "Choose a home fibre plan" : "Choose a business fibre plan"}
        </legend>
        {plans.map((plan) => {
          const selected = selectedPlanId === plan.id;
          const downloadSpeed = `${formatSpeed(plan.download)} down`;
          return (
            <motion.label
              key={plan.id}
              layout={!reduceMotion}
              className={cn("signup-plan-choice", selected && "is-selected")}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", damping: 30, stiffness: 400, mass: 0.85 }}
            >
              <input
                className="signup-visually-hidden signup-plan-choice__input"
                type="radio"
                name="selectedPlan"
                value={plan.id}
                checked={selected}
                onChange={() => onSelectPlan(plan.id)}
              />
              <span className="signup-plan-choice__copy">
                <span className="signup-plan-choice__title-line">
                  <strong>{plan.name}</strong>
                  {plan.popular && <span className="signup-plan-choice__popular">Most popular</span>}
                </span>
                <span className="signup-plan-choice__summary">{downloadSpeed}</span>
              </span>
              <span className="signup-plan-choice__price">
                <strong>{formatPlanPrice(plan)}</strong>
                <span>/ {plan.cycle === "month" ? "month" : plan.cycle}</span>
              </span>
              <span className="signup-plan-choice__indicator" aria-hidden="true">
                {selected && <motion.span layoutId={reduceMotion ? undefined : "signup-plan-selected"} className="signup-plan-choice__selected-mark"><Check size={18} strokeWidth={2.5} /></motion.span>}
              </span>
              {selected && <motion.span layoutId={reduceMotion ? undefined : "signup-plan-surface"} className="signup-plan-choice__surface" transition={reduceMotion ? { duration: 0 } : { type: "spring", damping: 30, stiffness: 400, mass: 0.85 }} />}
            </motion.label>
          );
        })}

        <motion.label
          layout={!reduceMotion}
          className={cn("signup-plan-choice signup-plan-choice--unsure", selectedPlanId === "not-sure-yet" && "is-selected")}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <input
            className="signup-visually-hidden signup-plan-choice__input"
            type="radio"
            name="selectedPlan"
            value="not-sure-yet"
            checked={selectedPlanId === "not-sure-yet"}
            onChange={() => onSelectPlan("not-sure-yet")}
          />
          <span className="signup-plan-choice__copy">
            <span className="signup-plan-choice__title-line"><strong>Not sure yet</strong></span>
            <span className="signup-plan-choice__summary">That’s okay. We’ll help you choose after we understand your area.</span>
          </span>
          <span className="signup-plan-choice__indicator" aria-hidden="true">
            {selectedPlanId === "not-sure-yet" && <motion.span layoutId={reduceMotion ? undefined : "signup-plan-selected"} className="signup-plan-choice__selected-mark"><Check size={18} strokeWidth={2.5} /></motion.span>}
          </span>
          {selectedPlanId === "not-sure-yet" && <motion.span layoutId={reduceMotion ? undefined : "signup-plan-surface"} className="signup-plan-choice__surface" transition={reduceMotion ? { duration: 0 } : { type: "spring", damping: 30, stiffness: 400, mass: 0.85 }} />}
        </motion.label>
      </fieldset>

    </section>
  );
}

export default PricingPlanToggle;
