"use server";

export type FormState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Record<string, string>, requireSchedule = false) {
  const errors: Record<string, string> = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!values.email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_RE.test(values.email)) {
    errors.email = "That email address doesn't look right.";
  }
  if (values.phone && !/^[+\d][\d\s-]{7,15}$/.test(values.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!values.phone) {
    errors.phone = "Please enter your phone number.";
  }
  if (!values.message || values.message.trim().length < 10) {
    errors.message = "Please tell us briefly about your matter (at least 10 characters).";
  }
  if (requireSchedule) {
    if (!values.date) errors.date = "Please choose a preferred date.";
    if (!values.time) errors.time = "Please choose a preferred time.";
  }

  return errors;
}

function readForm(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") out[key] = value.trim();
  }
  return out;
}

async function persist(kind: string, values: Record<string, string>) {
  console.log(`[juridico:${kind}]`, JSON.stringify({ ...values, honeypot: undefined, receivedAt: new Date().toISOString() }));
}

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = readForm(formData);

  if (values.company_website) {
    return { status: "success", message: "Your request has been received.", errors: {} };
  }

  const errors = validate(values);
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please correct the highlighted fields.", errors };
  }

  await persist("contact", values);
  return { status: "success", message: "Your request has been received. Our team will reach out to you shortly.", errors: {} };
}

export async function submitAppointment(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = readForm(formData);

  if (values.company_website) {
    return { status: "success", message: "Your request has been received.", errors: {} };
  }

  const errors = validate(values, true);
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please correct the highlighted fields.", errors };
  }

  await persist("appointment", values);
  return { status: "success", message: "Your request has been received. Our team will confirm the details by phone or email.", errors: {} };
}
