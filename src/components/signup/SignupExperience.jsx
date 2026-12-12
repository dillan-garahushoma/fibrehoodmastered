import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import { formatSpeed } from "@/data/plans";
import Logo from "@/components/brand/Logo";
import PricingPlanToggle from "@/components/ui/pricing-plan-toggle";
import { SIGNUP_STEPS } from "./signup-data";
import { deriveConnectionProfile } from "./signup-profile";
import "./signup-experience.css";

const CONTACT_METHODS = [
  {
    name: "WhatsApp",
    description: "Message me",
    Icon: MessageCircle,
  },
  {
    name: "Call",
    description: "Give me a call",
    Icon: Phone,
  },
  {
    name: "Email",
    description: "Send me an email",
    Icon: Mail,
  },
];

const STEP_VARIANTS = {
  enter: (direction) => ({ opacity: 0, x: direction * 18 }),
  center: { opacity: 1, x: 0 },
};

function formatPlanPrice(plan) {
  if (!plan) return "";
  const prefix = plan.currency === "USD" ? "US$" : "$";
  return prefix + plan.price;
}

function DetailsStep({ form, errors, onUpdate }) {
  return (
    <section className="signup-step" aria-label="Your contact details">
      <div className="signup-fields-grid">
        <label className="signup-field" htmlFor="firstName">
          <span className="signup-field__label">First name <span>Required</span></span>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            value={form.firstName}
            onChange={(event) => onUpdate("firstName", event.target.value)}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            required
          />
          {errors.firstName && <span id="firstName-error" className="signup-field__error">{errors.firstName}</span>}
        </label>
        <label className="signup-field" htmlFor="lastName">
          <span className="signup-field__label">Last name <span>Required</span></span>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            value={form.lastName}
            onChange={(event) => onUpdate("lastName", event.target.value)}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
            required
          />
          {errors.lastName && <span id="lastName-error" className="signup-field__error">{errors.lastName}</span>}
        </label>
        <label className="signup-field" htmlFor="phone">
          <span className="signup-field__label">Mobile / WhatsApp <span>Required</span></span>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(event) => onUpdate("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            required
          />
          {errors.phone && <span id="phone-error" className="signup-field__error">{errors.phone}</span>}
        </label>
        <label className="signup-field" htmlFor="email">
          <span className="signup-field__label">Email address <span>Optional</span></span>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={(event) => onUpdate("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <span id="email-error" className="signup-field__error">{errors.email}</span>}
        </label>
      </div>
    </section>
  );
}

function AddressStep({ form, errors, onUpdate }) {
  return (
    <section className="signup-step" aria-label="Connection address">
      <div className="signup-address-note">
        <MapPin size={18} strokeWidth={1.8} aria-hidden="true" />
        <span>The team will check this address for coverage.</span>
      </div>
      <div className="signup-fields-grid">
        <label className="signup-field" htmlFor="suburb">
          <span className="signup-field__label">Suburb / area <span>Required</span></span>
          <input
            id="suburb"
            name="suburb"
            type="text"
            autoComplete="address-level2"
            value={form.suburb}
            onChange={(event) => onUpdate("suburb", event.target.value)}
            aria-invalid={Boolean(errors.suburb)}
            aria-describedby={errors.suburb ? "suburb-error" : undefined}
            required
          />
          {errors.suburb && <span id="suburb-error" className="signup-field__error">{errors.suburb}</span>}
        </label>
        <label className="signup-field" htmlFor="street">
          <span className="signup-field__label">Street address or building <span>Required</span></span>
          <input
            id="street"
            name="street"
            type="text"
            autoComplete="address-line1"
            value={form.street}
            onChange={(event) => onUpdate("street", event.target.value)}
            aria-invalid={Boolean(errors.street)}
            aria-describedby={errors.street ? "street-error" : undefined}
            required
          />
          {errors.street && <span id="street-error" className="signup-field__error">{errors.street}</span>}
        </label>
      </div>
    </section>
  );
}

function ContactStep({ preferredContact, onContactChange, form, errors, onUpdate }) {
  return (
    <section className="signup-step" aria-label="Follow-up preference">
      <fieldset className="signup-contact-options">
        <legend className="signup-visually-hidden">Choose how the Fibrehood team should reach you</legend>
        {CONTACT_METHODS.map(({ name, description, Icon }) => (
          <label
            key={name}
            className={
              preferredContact === name
                ? "signup-contact-option is-selected"
                : "signup-contact-option"
            }
          >
            <input
              className="signup-visually-hidden signup-contact-option__input"
              type="radio"
              name="preferredContact"
              value={name}
              checked={preferredContact === name}
              onChange={() => onContactChange(name)}
            />
            <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
            <span className="signup-contact-option__copy">
              <strong>{name}</strong>
              <span>{description}</span>
            </span>
            <span className="signup-contact-option__indicator" aria-hidden="true">
              <Check size={13} strokeWidth={2.8} />
            </span>
          </label>
        ))}
      </fieldset>

      <label className="signup-consent" htmlFor="consent">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          checked={form.consent}
          onChange={(event) => onUpdate("consent", event.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "consent-error" : undefined}
          required
        />
        <span>
          I agree that Fibrehood may contact me about my sign-up. See the{" "}
          <Link to="/privacy">Privacy Policy</Link>.
          {errors.consent && (
            <span id="consent-error" className="signup-field__error">{errors.consent}</span>
          )}
        </span>
      </label>
    </section>
  );
}

function ConnectionProfile({ step, plan, selectedPlanId, form, preferredContact, reduceMotion, started }) {
  const checkpoints = deriveConnectionProfile({ step, plan, selectedPlanId, form, preferredContact });
  const progress = Math.round(((step + 1) / SIGNUP_STEPS.length) * 100);

  return (
    <aside className={`connection-profile${started ? " is-started" : ""}`} aria-label="Your connection preview">
      <div className="connection-profile__art" />
      <div className="connection-profile__scrim" />
      <div className="connection-profile__content">
        <AnimatePresence mode="wait" initial={false}>
          {!started ? (
            <motion.div
              key="intro"
              className="connection-profile__intro-state"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <Logo tone="light" showTagline={false} className="connection-profile__logo" />
              <div className="connection-profile__intro-copy">
                <h2>Let’s build your<br />connection.</h2>
                <p>Choose what works for you. We’ll shape the details together.</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              className="connection-profile__preview-state"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.36, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <div className="connection-profile__preview-heading">
                <h2>A clearer picture.</h2>
              </div>
              <ol className="connection-profile__list" aria-label="Connection request details">
                {checkpoints.map((item, index) => (
                  <motion.li
                    key={item.label}
                    className="connection-profile__item"
                    data-done={item.done ? "true" : "false"}
                    data-current={item.current ? "true" : "false"}
                    layout={!reduceMotion}
                    initial={false}
                    animate={reduceMotion ? {} : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: reduceMotion ? 0 : index * 0.025 }}
                  >
                    <span className="connection-profile__node" aria-hidden="true">
                      {item.done ? <Check size={13} strokeWidth={2.6} /> : <span />}
                    </span>
                    <span className="connection-profile__copy">
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </span>
                    {item.pending && <span className="connection-profile__pending">Coverage check pending</span>}
                  </motion.li>
                ))}
              </ol>
              {plan && (
                <div className="connection-profile__plan-line">
                  <span>{formatSpeed(plan.download)} down <b>·</b> {formatSpeed(plan.upload)} up</span>
                  <strong>{formatPlanPrice(plan)} / {plan.cycle}</strong>
                </div>
              )}
              <p className="connection-profile__footnote">Your details are a request for follow-up. The team will confirm coverage and next steps.</p>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="connection-profile__progress" aria-label={`Step ${step + 1} of ${SIGNUP_STEPS.length}: ${activeStepLabel(step)}`}>
          <div className="connection-profile__progress-copy">
            <span>Step {step + 1} of {SIGNUP_STEPS.length}</span>
            <strong>{SIGNUP_STEPS[step].shortTitle}</strong>
          </div>
          <div
            className="connection-profile__progress-track"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={SIGNUP_STEPS.length}
            aria-valuenow={step + 1}
            aria-valuetext={`Step ${step + 1} of ${SIGNUP_STEPS.length}: ${SIGNUP_STEPS[step].title}`}
          ><motion.span animate={{ width: `${progress}%` }} transition={reduceMotion ? { duration: 0 } : { duration: 0.4, ease: "easeOut" }} /></div>
        </div>
      </div>
    </aside>
  );
}

function activeStepLabel(step) {
  return SIGNUP_STEPS[step]?.title ?? "Your plan";
}

function SignupSuccess({ result, selectedPlan }) {
  const reduceMotion = useReducedMotion();
  const [copyState, setCopyState] = useState("idle");

  async function copyReference() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(result.reference);
      setCopyState("copied");
    } catch {
      setCopyState("unavailable");
    }
  }

  return (
    <motion.section
      className="signup-success"
      role="region"
      aria-labelledby="signup-success-heading"
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="signup-visually-hidden" role="status">
        Request received. The Fibrehood team will follow up by {result.preferredContact}.
      </span>
      <div className="signup-success__main">
        <div className="signup-success__intro">
          <div className="signup-success__mark" aria-hidden="true">
            <CheckCircle2 size={28} strokeWidth={1.8} />
          </div>
          <div className="signup-success__copy">
            <h2 id="signup-success-heading">Request received.</h2>
            <p>Thanks, {result.firstName}. Your connection request is with the Fibrehood team.</p>
          </div>
        </div>

        <dl className="signup-success__details">
          {selectedPlan && (
            <div>
              <dt>Selected plan</dt>
              <dd>{selectedPlan.name}</dd>
            </div>
          )}
          <div>
            <dt>Follow-up by</dt>
            <dd>{result.preferredContact}</dd>
          </div>
        </dl>

        <div className="signup-success__reference">
          <div>
            <span className="signup-success__reference-label">Your reference</span>
            <strong>{result.reference}</strong>
          </div>
          <button type="button" onClick={copyReference} className="signup-success__copy-button">
            {copyState === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copyState === "copied" ? "Copied" : "Copy reference"}
          </button>
          <span className="signup-success__copy-feedback" aria-live="polite">
            {copyState === "unavailable" ? "Clipboard access is unavailable. Select the reference to copy it." : ""}
          </span>
        </div>

        <Link className="signup-success__home" to="/">
          Return home <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <aside className="signup-success__next" aria-labelledby="signup-success-next-heading">
        <h3 id="signup-success-next-heading">What happens next</h3>
        <ol className="signup-success__steps">
          <li>
            <span className="signup-success__step-marker" aria-hidden="true" />
            <div>
              <strong>Coverage check</strong>
              <p>We’ll check coverage for the address you shared.</p>
            </div>
          </li>
          <li>
            <span className="signup-success__step-marker" aria-hidden="true" />
            <div>
              <strong>Personal follow-up</strong>
              <p>The Fibrehood team will be in touch by {result.preferredContact}.</p>
            </div>
          </li>
        </ol>
      </aside>
    </motion.section>
  );
}

export function SignupExperience({
  step,
  direction,
  onBack,
  form,
  errors,
  error,
  busy,
  result,
  selectedPlanId,
  category,
  selectedPlan,
  preferredContact,
  isPlanPreselected,
  onSelectPlan,
  onSelectCategory,
  onContactChange,
  onUpdate,
  onSubmit,
  formRef,
  stepTitleRef,
}) {
  const reduceMotion = useReducedMotion();
  const scrollRef = useRef(null);
  const [hasMoreContent, setHasMoreContent] = useState(false);
  const activeStep = SIGNUP_STEPS[step];
  const [previewStarted, setPreviewStarted] = useState(Boolean(isPlanPreselected));
  const selectPlan = (id) => { setPreviewStarted(true); onSelectPlan(id); };
  const selectCategory = (id) => { setPreviewStarted(true); onSelectCategory(id); };
  const updateForm = (name, value) => { setPreviewStarted(true); onUpdate(name, value); };
  const changeContact = (value) => { setPreviewStarted(true); onContactChange(value); };

  useEffect(() => {
    const region = scrollRef.current;
    if (!region) return undefined;
    region.scrollTop = 0;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setHasMoreContent(step === 0 && window.innerWidth > 980 && region.scrollHeight > region.clientHeight + region.scrollTop + 2);
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(region);
    if (region.firstElementChild) observer.observe(region.firstElementChild);
    measure();
    region.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      region.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [step, category, errors, error]);

  const scrollForMore = () => {
    const region = scrollRef.current;
    if (region) region.scrollBy({ top: Math.max(120, region.clientHeight * 0.68), behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="signup-page">
      <div className="signup-main">
        {result ? (
          <SignupSuccess result={result} selectedPlan={selectedPlan} />
        ) : (
          <div className="signup-workspace">
            <div className="signup-workspace__content">
              <div className="signup-main-column">
              <form
                ref={formRef}
                className="signup-form"
                data-step={step}
                onSubmit={onSubmit}
                noValidate
                aria-labelledby="signup-step-title"
              >
                <div className="signup-form__stage">
                  <div className="signup-form__heading">
                    <div>
                      <h1 id="signup-step-title" ref={stepTitleRef} tabIndex={-1}>{activeStep.title}</h1>
                      <p>{activeStep.detail}</p>
                    </div>
                    <span className="signup-form__counter" aria-label={`Step ${step + 1} of ${SIGNUP_STEPS.length}`}>
                      <strong>0{step + 1}</strong><span> / 0{SIGNUP_STEPS.length}</span>
                    </span>
                  </div>
                </div>
                <p className="signup-visually-hidden" aria-live="polite" aria-atomic="true">
                  Step {step + 1} of {SIGNUP_STEPS.length}: {activeStep.title}
                </p>

                {error && (
                  <p className="signup-submit-error" role="alert">
                    <span aria-hidden="true">!</span>
                    {error}
                  </p>
                )}

                <div className="signup-form__scroll-frame" data-has-more={step === 0 && hasMoreContent ? "true" : "false"}>
                  <div
                    ref={scrollRef}
                    className="signup-form__scroll"
                    tabIndex={step === 0 ? 0 : undefined}
                    role={step === 0 ? "region" : undefined}
                    aria-labelledby={step === 0 ? "signup-step-title" : undefined}
                  >
                    <fieldset className="signup-form__body" disabled={busy}>
                      <legend className="signup-visually-hidden">{activeStep.title}</legend>
                      <motion.div
                        key={step}
                        custom={direction}
                        className="signup-step-motion"
                        variants={STEP_VARIANTS}
                        initial={reduceMotion ? false : "enter"}
                        animate="center"
                        onAnimationComplete={() => {
                          const invalid = formRef.current?.querySelector('[aria-invalid="true"]');
                          invalid?.focus({ preventScroll: true });
                          invalid?.scrollIntoView({ block: "nearest" });
                        }}
                        transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      >
                      {step === 0 && (
                        <PricingPlanToggle
                          category={category}
                          onSelectCategory={selectCategory}
                          selectedPlanId={selectedPlanId}
                          onSelectPlan={selectPlan}
                          reduceMotion={reduceMotion}
                        />
                      )}
                      {step === 1 && (
                        <DetailsStep form={form} errors={errors} onUpdate={updateForm} />
                      )}
                      {step === 2 && (
                        <AddressStep form={form} errors={errors} onUpdate={updateForm} />
                      )}
                      {step === 3 && (
                        <ContactStep
                          preferredContact={preferredContact}
                          onContactChange={changeContact}
                          form={form}
                          errors={errors}
                          onUpdate={updateForm}
                        />
                      )}
                      </motion.div>
                    </fieldset>
                  </div>
                  {hasMoreContent && (
                    <button type="button" className="signup-scroll-cue" onClick={scrollForMore} aria-label="Scroll to more form options">
                      <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="signup-form__footer">
                <div className="signup-form__actions">
                  {step > 0 ? (
                    <button
                      type="button"
                      className="signup-button signup-button--back"
                      onClick={onBack}
                      disabled={busy}
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < SIGNUP_STEPS.length - 1 ? (
                    <button
                      type="submit"
                      className="signup-button signup-button--continue"
                      disabled={busy}
                    >
                      Continue <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="signup-button signup-button--continue"
                      disabled={busy}
                    >
                      {busy ? (
                        <>
                          <LoaderCircle className="signup-button__spinner" size={17} aria-hidden="true" />
                          Sending request…
                        </>
                      ) : (
                        <>
                          Send my request <ArrowRight size={16} aria-hidden="true" />
                        </>
                      )}
                    </button>
                  )}
                </div>
                {step === SIGNUP_STEPS.length - 1 && (
                  <p className="signup-form__reassurance">
                    The Fibrehood team will follow up by {preferredContact}.
                  </p>
                )}
                </div>
              </form>
              </div>
              <ConnectionProfile
                step={step}
                plan={selectedPlan}
                selectedPlanId={selectedPlanId}
                form={form}
                preferredContact={preferredContact}
                reduceMotion={reduceMotion}
                started={previewStarted || step > 0}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SignupExperience;
