import assert from "node:assert/strict";
import test from "node:test";
import { deriveConnectionProfile } from "../src/components/signup/signup-profile.js";

const blankForm = () => ({
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  suburb: "",
  street: "",
  consent: false,
});

test("connection profile mirrors the current plan and customer details", () => {
  const form = { ...blankForm(), firstName: "Ari", lastName: "Moyo", phone: "+263 77 123 4567" };
  const profile = deriveConnectionProfile({
    step: 1,
    plan: { name: "Smart Home Connect" },
    selectedPlanId: "smart-home-connect",
    form,
    preferredContact: "WhatsApp",
  });

  assert.equal(profile[0].value, "Smart Home Connect");
  assert.equal(profile[0].done, true);
  assert.equal(profile[1].value, "Ari Moyo");
  assert.equal(profile[1].done, true);
  assert.equal(profile[1].current, true);
});

test("an entered address stays explicitly pending coverage verification", () => {
  const profile = deriveConnectionProfile({
    step: 2,
    plan: null,
    selectedPlanId: "not-sure-yet",
    form: { ...blankForm(), street: "12 Example Road" },
    preferredContact: "Call",
  });

  assert.equal(profile[0].value, "Not sure yet");
  assert.equal(profile[2].value, "12 Example Road");
  assert.equal(profile[2].pending, true);
  assert.equal(profile[2].current, true);
});

test("profile information remains derived when the customer navigates back", () => {
  const form = {
    ...blankForm(),
    firstName: "Ari",
    lastName: "Moyo",
    phone: "+263 77 123 4567",
    street: "12 Example Road",
    suburb: "Avondale",
    consent: true,
  };
  const profile = deriveConnectionProfile({
    step: 1,
    plan: null,
    selectedPlanId: "not-sure-yet",
    form,
    preferredContact: "Email",
  });

  assert.equal(profile[1].value, "Ari Moyo");
  assert.equal(profile[2].value, "12 Example Road, Avondale");
  assert.equal(profile[2].pending, true);
  assert.equal(profile[3].value, "Email");
});
