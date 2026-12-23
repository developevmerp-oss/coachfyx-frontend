"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Icon from "./icon";
import { segments } from "./content";

// One schema for every form on the site. Messages are shown under each field.
const schema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "That name is too long.")
    .required("Please enter your name."),
  email: yup
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "That email is too long.")
    .required("Please enter your work email."),
  business: yup
    .string()
    .trim()
    .min(2, "Please enter your institute or business name.")
    .max(150, "That name is too long.")
    .required("Please enter your institute or business name."),
  segment: yup
    .string()
    .oneOf(segments, "Please choose what you do.")
    .required("Please choose what you do."),
});

function Field({ label, error, children }) {
  return (
    <label className={error ? "has-error" : undefined}>
      {label}
      {children}
      {error && (
        <span className="field-error" role="alert">
          <Icon name="x" /> {error}
        </span>
      )}
    </label>
  );
}

export default function DemoForm() {
  const [status, setStatus] = useState({ message: "", error: false });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", business: "", segment: "" },
  });

  async function submit(values) {
    setStatus({ message: "Submitting your request…", error: false });
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        body: new URLSearchParams(values),
      });
      const reply = await res.json();
      if (res.ok) reset();
      setStatus({ message: reply.message, error: !res.ok });
    } catch {
      setStatus({
        message: "Your request wasn’t submitted. Please try again.",
        error: true,
      });
    }
  }

  return (
    <form
      id="demo-form"
      className="form"
      noValidate
      onSubmit={handleSubmit(submit)}
    >
      <h2>Book your free demo</h2>
      <div className="form-row">
        <Field label="Full name" error={errors.name?.message}>
          <input
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </Field>
        <Field label="Work email" error={errors.email?.message}>
          <input
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
      </div>
      <Field
        label="Institute or business name"
        error={errors.business?.message}
      >
        <input
          placeholder="Your organisation"
          autoComplete="organization"
          aria-invalid={!!errors.business}
          {...register("business")}
        />
      </Field>
      <Field label="What do you do?" error={errors.segment?.message}>
        <select aria-invalid={!!errors.segment} {...register("segment")}>
          <option value="" disabled>
            Select your teaching model
          </option>
          {segments.map((segment) => (
            <option key={segment}>{segment}</option>
          ))}
        </select>
      </Field>
      <button className="btn primary" type="submit" disabled={isSubmitting}>
        Book my free demo <Icon name="arrow" />
      </button>
      <p className="form-note">
        Preview form. Use sample contact details to test.
      </p>
      <p
        className={`form-status${status.error ? " error" : ""}`}
        role="status"
        hidden={!status.message}
      >
        {status.message}
      </p>
    </form>
  );
}
