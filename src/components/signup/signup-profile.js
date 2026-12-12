export function deriveConnectionProfile({
  step,
  plan,
  selectedPlanId,
  form,
  preferredContact,
}) {
  const name = [form.firstName.trim(), form.lastName.trim()].filter(Boolean).join(" ");
  const location = [form.street.trim(), form.suburb.trim()].filter(Boolean).join(", ");
  const hasPlanChoice = Boolean(plan) || selectedPlanId === "not-sure-yet";

  return [
    {
      label: "Plan",
      value: plan ? plan.name : hasPlanChoice ? "Not sure yet" : "Choose a plan",
      done: hasPlanChoice,
      current: step === 0,
    },
    {
      label: "Your details",
      value: name || "Add your name and number",
      done: Boolean(name && form.phone.trim()),
      current: step === 1,
    },
    {
      label: "Location",
      value: location || "Where should we check?",
      done: Boolean(location),
      current: step === 2,
      pending: Boolean(location),
    },
    {
      label: "Follow-up",
      value: preferredContact,
      done: step === 3 && Boolean(form.consent),
      current: step === 3,
    },
  ];
}
