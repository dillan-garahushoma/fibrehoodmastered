import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SignupExperience } from "@/components/signup/SignupExperience";
import { SIGNUP_PLANS, SIGNUP_STEPS } from "@/components/signup/signup-data";
import { makeReference, submitLead } from "@/lib/leads";

const EMPTY = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  suburb: "",
  street: "",
  consent: false,
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function stepErrors(step, form) {
  const next = {};
  if (step === 1) {
    if (!form.firstName.trim()) next.firstName = "Enter your first name.";
    if (!form.lastName.trim()) next.lastName = "Enter your last name.";
    if (form.phone.replace(/\D/g, "").length < 7) {
      next.phone = "Enter a valid mobile or WhatsApp number.";
    }
    if (form.email.trim() && !EMAIL.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
  }
  if (step === 2) {
    if (!form.suburb.trim()) next.suburb = "Enter your suburb or area.";
    if (!form.street.trim()) next.street = "Enter your street address or building.";
  }
  if (step === 3 && !form.consent) {
    next.consent = "Please agree to being contacted about your sign-up.";
  }
  return next;
}

export default function Signup() {
  const [params] = useSearchParams();
  const queryPlan = params.get("plan");
  const initialPlan = SIGNUP_PLANS.find((plan) => plan.id === queryPlan);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedPlanId, setSelectedPlanId] = useState(
    initialPlan?.id || "not-sure-yet"
  );
  const [category, setCategory] = useState(initialPlan?.segment || "home");
  const [preferredContact, setPreferredContact] = useState("WhatsApp");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [focusInvalidAttempt, setFocusInvalidAttempt] = useState(0);
  const formRef = useRef(null);
  const stepTitleRef = useRef(null);
  const previousStep = useRef(step);
  const selectedPlan = useMemo(
    () => SIGNUP_PLANS.find((plan) => plan.id === selectedPlanId),
    [selectedPlanId]
  );

  useEffect(() => {
    const plan = SIGNUP_PLANS.find((item) => item.id === queryPlan);
    if (!plan) return;
    setSelectedPlanId(plan.id);
    setCategory(plan.segment);
  }, [queryPlan]);

  useEffect(() => {
    const changedStep = previousStep.current !== step;
    previousStep.current = step;
    const frame = window.requestAnimationFrame(() => {
      if (changedStep) {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
      const invalid = formRef.current?.querySelector('[aria-invalid="true"]');
      if (invalid && (changedStep || focusInvalidAttempt > 0)) {
        invalid.focus({ preventScroll: true });
      } else if (changedStep) {
        stepTitleRef.current?.focus({ preventScroll: true });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [step, focusInvalidAttempt]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setError("");
  }

  function selectCategory(nextCategory) {
    setCategory(nextCategory);
    if (selectedPlan && selectedPlan.segment !== nextCategory) {
      setSelectedPlanId("not-sure-yet");
    }
  }

  function moveToStep(nextStep, nextDirection) {
    setDirection(nextDirection);
    setStep(nextStep);
  }

  function moveNext() {
    const nextErrors = stepErrors(step, form);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setFocusInvalidAttempt((current) => current + 1);
      return;
    }
    setErrors({});
    setError("");
    moveToStep(Math.min(step + 1, SIGNUP_STEPS.length - 1), 1);
  }

  function moveBack() {
    setErrors({});
    setError("");
    moveToStep(Math.max(step - 1, 0), -1);
  }

  async function submit(event) {
    event.preventDefault();
    if (busy || result) return;

    for (let index = 1; index < SIGNUP_STEPS.length; index += 1) {
      const nextErrors = stepErrors(index, form);
      if (Object.keys(nextErrors).length) {
        setErrors(nextErrors);
        setError("");
        if (index === step) {
          setFocusInvalidAttempt((current) => current + 1);
        } else {
          moveToStep(index, index > step ? 1 : -1);
        }
        return;
      }
    }

    setBusy(true);
    setError("");
    const reference = makeReference();
    try {
      await submitLead({
        name: form.firstName.trim() + " " + form.lastName.trim(),
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: form.street.trim() + ", " + form.suburb.trim(),
        segment: selectedPlan?.segment || "unsure",
        intent: "register_interest",
        source: "signup",
        reference,
        consent: form.consent,
        selected_plan: selectedPlan?.id || null,
        message: [
          "Plan: " + (selectedPlan?.name || "Not sure yet"),
          "Preferred contact: " + preferredContact,
          "Address: " + form.street.trim() + ", " + form.suburb.trim(),
        ].join(" | "),
        utm:
          [
            params.get("utm_source") && "source=" + params.get("utm_source"),
            params.get("utm_medium") && "medium=" + params.get("utm_medium"),
            params.get("utm_campaign") && "campaign=" + params.get("utm_campaign"),
          ]
            .filter(Boolean)
            .join("&") || undefined,
      });
      setResult({
        reference,
        firstName: form.firstName.trim(),
        preferredContact,
      });
    } catch (err) {
      setError(err?.message || "We couldn’t send your sign-up. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SignupExperience
      step={step}
      direction={direction}
      onBack={moveBack}
      form={form}
      errors={errors}
      error={error}
      busy={busy}
      result={result}
      selectedPlanId={selectedPlanId}
      category={category}
      selectedPlan={selectedPlan}
      preferredContact={preferredContact}
      isPlanPreselected={Boolean(queryPlan && selectedPlan?.id === queryPlan)}
      onSelectPlan={setSelectedPlanId}
      onSelectCategory={selectCategory}
      onContactChange={setPreferredContact}
      onUpdate={update}
      onSubmit={step === SIGNUP_STEPS.length - 1 ? submit : (event) => {
        event.preventDefault();
        moveNext();
      }}
      formRef={formRef}
      stepTitleRef={stepTitleRef}
    />
  );
}
