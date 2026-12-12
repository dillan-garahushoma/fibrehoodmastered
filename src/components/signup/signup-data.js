import { PLANS } from "@/data/plans";

export const SIGNUP_PLANS = PLANS.filter(
  (plan) => plan.segment === "home" || plan.segment === "business"
);

export const SIGNUP_STEPS = [
  { title: "Your plan", shortTitle: "Plan", detail: "Choose a connection" },
  { title: "Your details", shortTitle: "You", detail: "Tell us who to contact" },
  { title: "Your address", shortTitle: "Address", detail: "Share where you want to connect" },
  {
    title: "Best way to reach you",
    shortTitle: "Contact",
    detail: "Choose how the team can follow up",
  },
];
