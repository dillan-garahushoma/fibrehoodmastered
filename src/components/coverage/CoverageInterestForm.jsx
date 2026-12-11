import React, { useEffect, useRef, useState } from "react";
import "./community.css";
import { ArrowRight, BriefcaseBusiness, Building2, CheckCircle2, Home, LoaderCircle, Check } from "lucide-react";
import { makeReference, submitLead } from "@/lib/leads";

const AUDIENCES = [
  { value: "home", label: "Home", Icon: Home },
  { value: "business", label: "Business", Icon: BriefcaseBusiness },
  { value: "complex", label: "Complex / estate", Icon: Building2 },
];

export function CoverageInterestForm({ initialAddress = "" }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState(/** @type {Record<string, string>} */ ({}));
  const sending = useRef(false);
  const formRef = useRef(null);
  const successRef = useRef(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", street: "", area: initialAddress, type: "home", consent: false });
  useEffect(() => { if (initialAddress) setForm((current) => ({ ...current, area: initialAddress })); }, [initialAddress]);
  useEffect(() => { if (status === "success") successRef.current?.focus(); }, [status]);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
    setError("");
    if (status === "error") setStatus("idle");
  }

  function validate() {
    /** @type {Record<string, string>} */
    const next = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!form.phone.trim()) next.phone = "Enter a mobile or WhatsApp number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.area.trim()) next.area = "Enter your suburb or area.";
    if (!form.consent) next.consent = "Please agree to being contacted about your coverage request.";
    return next;
  }

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;
    setError("");
    const nextErrors = validate();
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      formRef.current?.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    sending.current = true;
    setStatus("sending");
    try {
      const response = await submitLead({
        name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(), address: [form.street?.trim(), form.area.trim()].filter(Boolean).join(", "),
        segment: form.type === "business" ? "business" : form.type === "complex" ? "complex" : "home",
        intent: "register_interest", reference: makeReference(), source: "coverage", consent: true,
        message: `Coverage interest: ${form.type}`
      });
      if (response?.ok !== true) throw new Error("We couldn’t confirm your registration. Please try again.");
      setStatus("success");
    } catch (err) {
      sending.current = false;
      setStatus("error");
      setError(err?.message || "We couldn’t send your request. Please try again.");
    }
  }

  function field(name, label, props = {}) {
    const id = `community-${name}`;
    return (
      <label className={`ci-field ci-field-${name}`} htmlFor={id}>
        <span>{label} {props.required ? null : <small>(optional)</small>}</span>
        <input {...props} id={id} name={name} disabled={status === "sending"} value={form[name] ?? ""} onChange={update}
          aria-invalid={Boolean(fieldErrors[name])} aria-describedby={fieldErrors[name] ? `${id}-error` : undefined}/>
        {fieldErrors[name] && <span className="ci-error" id={`${id}-error`}>{fieldErrors[name]}</span>}
      </label>
    );
  }

  if (status === "success") return (
    <div className="ci-form ci-success" role="status" tabIndex={-1} ref={successRef}>
      <CheckCircle2 aria-hidden="true" size={36}/>
      <h3>Interest registered</h3>
      <p>The Fibrehood team has received your request for {form.area}.</p>
    </div>
  );

  return (
    <form ref={formRef} className="ci-form" aria-labelledby="coverage-interest-title" noValidate onSubmit={submit}>
      <h3 id="coverage-interest-title">Register interest</h3>
      <p>Tell us where you’d like fibre and how we can reach you.</p>
      <fieldset className="ci-categories" disabled={status === "sending"}>
        <legend>I’m registering for a</legend>
        <div>{AUDIENCES.map(({ value, label, Icon }) => (
          <label key={value}>
            <input type="radio" name="type" value={value} checked={form.type === value} onChange={update}/>
            <span><Icon aria-hidden="true" size={20}/>{label}<Check className="ci-check" aria-hidden="true" size={15}/></span>
          </label>
        ))}</div>
      </fieldset>
      <div className="ci-fields">
        {field("area", "Suburb / area", { required: true, autoComplete: "address-level2" })}
        {field("street", "Street or building", { autoComplete: "address-line1" })}
        {field("name", "Full name", { required: true, autoComplete: "name" })}
        {field("phone", "Mobile / WhatsApp", { required: true, type: "tel", autoComplete: "tel" })}
        {field("email", "Email address", { type: "email", autoComplete: "email" })}
      </div>
      <label className="ci-consent">
        <input type="checkbox" name="consent" required disabled={status === "sending"} checked={form.consent} onChange={(event) => {
          setForm((current) => ({ ...current, consent: event.target.checked }));
          setFieldErrors((current) => ({ ...current, consent: "" }));
        }} aria-invalid={Boolean(fieldErrors.consent)} aria-describedby={fieldErrors.consent ? "ci-consent-error" : undefined}/>
        Fibrehood may contact me about fibre in my area.
      </label>
      {fieldErrors.consent && <p id="ci-consent-error" className="ci-error">{fieldErrors.consent}</p>}
      {error && <p role="alert" className="ci-alert">{error}</p>}
      <button className="ci-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? <>Sending… <LoaderCircle className="ci-spin" aria-hidden="true"/></> : <>Register interest <ArrowRight aria-hidden="true" size={20}/></>}
      </button>
    </form>
  );
}
