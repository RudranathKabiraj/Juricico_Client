"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { submitContact, type FormState } from "@/app/actions";
import { practiceOptions } from "@/content/practices";
import { ArrowUpRight } from "@/components/system/icons";
import {
  Field,
  TextAreaField,
  SelectField,
  Honeypot,
  SubmitButton,
  FormStatus,
} from "./fields";

const initial: FormState = { status: "idle", message: "", errors: {} };

function ContactSubmit() {
  const { pending } = useFormStatus();
  return (
    <SubmitButton pending={pending}>
      <span className="shiny-text">Request a Consultation</span>
      <ArrowUpRight className="h-4 w-4 btn-arrow" />
    </SubmitButton>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(submitContact, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  return (
    <div>
      <FormStatus state={state} />
      <form ref={formRef} action={action} className={state.status === "success" ? "hidden" : "mt-4 grid gap-x-10 gap-y-8 sm:grid-cols-2"}>
        <Honeypot />
        <Field label="Name" name="name" required autoComplete="name" error={state.errors.name} />
        <Field label="Email" name="email" type="email" required autoComplete="email" error={state.errors.email} />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" error={state.errors.phone} />
        <SelectField
          label="Practice Area (optional)"
          name="practice"
          options={[...practiceOptions]}
          placeholder="Select a practice area"
        />
        <TextAreaField label="Message" name="message" required rows={5} error={state.errors.message} />
        <div className="sm:col-span-2 flex flex-col items-start gap-5">
          <ContactSubmit />
          <p className="text-[12px] leading-relaxed text-smoke">
            Submitting this form shares your details with Juridico Consultancy &amp; Partners so we may respond to your
            enquiry. It does not create an attorney–client relationship.
          </p>
        </div>
      </form>
    </div>
  );
}
