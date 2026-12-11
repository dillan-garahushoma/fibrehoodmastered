# 21st.dev: Contact Form

- Detail: https://21st.dev/@kevingirelli/components/contact-form
- Source: https://github.com/KevinGirelli/corsair-ui/blob/main/registry/default/components/blocks/contact-form.tsx
- License: linked GitHub MIT license; code not acquired.
- Desktop preview capture: `21st-contact-form-desktop.png` in the private session visualization folder.

## Composition and implementation observations

At 1440 × 1000, the compact form section uses two balanced columns: an eyebrow, “Get in touch” heading, short invitation, email link, and response-time note on the left; a bordered form card on the right. Name and email share the first row, with message spanning the full width below and the send action at the lower left. Field names appear above controls.

The source defines name/email/message values and a caller-provided async `onSubmit`, with pending, success, and error states. It shows a status region for success and alert region for errors. Native `required` validation appears in the source. The default response-time text and `hello@example.com` are demo copy. No form was submitted and no success/error state was triggered.

## Reuse decision and FibreHood fit

The listing links to the MIT license, but the component depends on six Corsair UI pieces (`Button`, `Card`, `Field`, `Input`, `Textarea`, `cn`) plus lucide-react. The target app stack is not configured, so copying only the block would not be complete and bringing its design-system primitives would add an unverified subsystem. No code was copied. Reassess if FibreHood later standardizes on those primitives.

For the contact/support pages, retain the information order: explain the reason to contact, offer a direct email fallback and realistic service window, then show a compact form with labels that remain visible. Wire success/error states to a real backend before using them, and only publish approved response-time claims.
