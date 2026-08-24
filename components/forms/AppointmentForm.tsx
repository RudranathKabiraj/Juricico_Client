"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { submitAppointment, type FormState } from "@/app/actions";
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

const TIME_SLOTS = [
  { value: "09:00 - 10:00", label: "9:00 – 10:00 AM" },
  { value: "10:00 - 11:00", label: "10:00 – 11:00 AM" },
  { value: "11:00 - 12:00", label: "11:00 AM – 12:00 PM" },
  { value: "12:00 - 13:00", label: "12:00 – 1:00 PM" },
  { value: "14:00 - 15:00", label: "2:00 – 3:00 PM" },
  { value: "15:00 - 16:00", label: "3:00 – 4:00 PM" },
  { value: "16:00 - 17:00", label: "4:00 – 5:00 PM" },
  { value: "17:00 - 18:00", label: "5:00 – 6:00 PM" },
];

function AppointmentSubmit() {
  const { pending } = useFormStatus();
  return (
    <SubmitButton pending={pending}>
      Request Appointment
      <ArrowUpRight className="h-4 w-4 btn-arrow" />
    </SubmitButton>
  );
}

export function AppointmentForm() {
  const [state, action] = useActionState(submitAppointment, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const today = new Date().toISOString().split("T")[0];

  return (
    <div>
      <FormStatus state={state} />
      <form
        ref={formRef}
        action={action}
        className={state.status === "success" ? "hidden" : "mt-4 grid gap-x-10 gap-y-8 sm:grid-cols-2"}
      >
        <Honeypot />
        <Field label="Name" name="name" required autoComplete="name" error={state.errors.name} />
        <Field label="Email" name="email" type="email" required autoComplete="email" error={state.errors.email} />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" error={state.errors.phone} />
        <SelectField
          label="Practice Area"
          name="practice"
          options={[...practiceOptions]}
          placeholder="Select a practice area"
        />
        <div className="relative">
          <Field label="Preferred Date" name="date" type="date" required min={today} error={state.errors.date} />
        </div>
        <SelectField
          label="Preferred Time"
          name="time"
          options={[...TIME_SLOTS]}
          placeholder="Select a time slot"
          error={state.errors.time}
        />
        <TextAreaField
          label="Briefly describe your matter"
          name="message"
          required
          rows={5}
          error={state.errors.message}
        />
        <div className="sm:col-span-2 flex flex-col items-start gap-5">
          <AppointmentSubmit />
          <p className="text-[12px] leading-relaxed text-smoke">
            Consultations are available Monday to Saturday, 9:00 AM – 6:00 PM. Your request is subject to confirmation
            by our team — an appointment is not confirmed until we contact you.
          </p>
        </div>
      </form>
    </div>
  );
}
