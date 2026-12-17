"use client";

import React, { useId, useRef, useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { getConsent } from "@/lib/consent";
import { sendGaEvent } from "@/lib/ga";
import {
  captureAttribution,
  getOrCreateSessionId,
  getOrCreateVisitorId,
} from "@/lib/trackerClient";
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckMarkIcon,
  ClockFastIcon,
  MailEnvelopeIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

type ContactTopic = "general" | "valuation" | "partnership" | "privacy";

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

interface SubmittedSummary {
  name: string;
  email: string;
  phone: string;
  topicLabel: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactFormClient() {
  const { lang, isModern, landingVariant, trackClick } = useApp();
  const uid = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<ContactTopic>("general");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field for spam bots

  const [touched, setTouched] = useState<{
    name?: boolean;
    email?: boolean;
    phone?: boolean;
    message?: boolean;
  }>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const topics: { value: ContactTopic; labelNo: string; labelEn: string }[] = [
    {
      value: "general",
      labelNo: "Generelt spørsmål",
      labelEn: "General question",
    },
    {
      value: "valuation",
      labelNo: "Verdivurdering & salg",
      labelEn: "Valuation & selling",
    },
    {
      value: "partnership",
      labelNo: "Samarbeid / megler",
      labelEn: "Partnership / agency",
    },
    {
      value: "privacy",
      labelNo: "Personvern & sletting",
      labelEn: "Privacy & data removal",
    },
  ];

  const getTopicLabel = (val: ContactTopic) => {
    const found = topics.find((item) => item.value === val) ?? topics[0];
    return lang === "no" ? found.labelNo : found.labelEn;
  };

  const validateField = (
    field: keyof FieldErrors,
    value: string
  ): string | undefined => {
    const trimmed = value.trim();
    if (field === "name") {
      if (!trimmed) {
        return lang === "no"
          ? "Skriv inn navnet ditt."
          : "Please enter your name.";
      }
      if (trimmed.length < 2) {
        return lang === "no"
          ? "Navnet må være minst 2 tegn."
          : "Name must be at least 2 characters.";
      }
      return undefined;
    }
    if (field === "email") {
      if (!trimmed || !EMAIL_RE.test(trimmed)) {
        return lang === "no"
          ? "Skriv inn en gyldig e-postadresse, for eksempel navn@eksempel.no."
          : "Enter a valid email address in the format name@example.com.";
      }
      return undefined;
    }
    if (field === "phone") {
      if (!trimmed) return undefined;
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 8) {
        return lang === "no"
          ? "Telefonnummer må ha minst 8 sifre, eller la feltet stå tomt."
          : "Phone number must have at least 8 digits, or leave this field blank.";
      }
      return undefined;
    }
    if (field === "message") {
      if (!trimmed || trimmed.length < 5) {
        return lang === "no"
          ? "Skriv en kort melding på minst 5 tegn slik at vi kan hjelpe deg."
          : "Please write a message of at least 5 characters so we can help.";
      }
      return undefined;
    }
    return undefined;
  };

  const handleBlur = (field: keyof FieldErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: msg }));
    if (msg) {
      setLiveAnnouncement("");
      window.setTimeout(() => setLiveAnnouncement(msg), 50);
    }
  };

  const handleChange = (
    field: keyof FieldErrors,
    value: string,
    setter: (v: string) => void
  ) => {
    setter(value);
    if (errors[field]) {
      const msg = validateField(field, value);
      if (!msg) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");

    const nextErrors: FieldErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      phone: validateField("phone", phone),
      message: validateField("message", message),
    };
    setTouched({ name: true, email: true, phone: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    const { sessionId, isNew } = getOrCreateSessionId();
    const attr = captureAttribution("/kontakt", isNew);
    const visitorId = getOrCreateVisitorId();
    const topicLabel = getTopicLabel(topic);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: topicLabel,
          message: message.trim(),
          website,
          landingPage: attr.landingPage,
          landingVariant,
          sessionId,
          visitorId,
          referrer: attr.referrer,
          utmSource: attr.utmSource,
          utmMedium: attr.utmMedium,
          utmCampaign: attr.utmCampaign,
          gclid: attr.gclid,
          gbraid: attr.gbraid,
          wbraid: attr.wbraid,
          lang,
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setSubmitError(
          data.error ||
            (lang === "no"
              ? "Kunne ikke sende meldingen akkurat nå. Vennligst prøv igjen."
              : "Could not send your message right now. Please try again.")
        );
        return;
      }

      if (getConsent().analytics) {
        sendGaEvent("generate_lead", {
          source: "contact",
          topic,
          landing_page: attr.landingPage,
          landing_variant: landingVariant,
        });
      }

      setSubmitted({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        topicLabel,
        message: message.trim(),
      });
      setLiveAnnouncement(
        lang === "no"
          ? "Meldingen din er sendt. Vi svarer innen én virkedag."
          : "Your message has been sent. We reply within one business day."
      );
      window.setTimeout(() => successRef.current?.focus(), 60);
    } catch {
      setSubmitError(
        lang === "no"
          ? "Nettverksfeil. Sjekk tilkoblingen og prøv igjen."
          : "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setTopic("general");
    setMessage("");
    setWebsite("");
    setTouched({});
    setErrors({});
    setSubmitError("");
    setSubmitted(null);
  };

  const headingId = `${uid}-heading`;
  const nameId = `${uid}-name`;
  const nameErrId = `${uid}-name-err`;
  const emailId = `${uid}-email`;
  const emailHintId = `${uid}-email-hint`;
  const emailErrId = `${uid}-email-err`;
  const phoneId = `${uid}-phone`;
  const phoneHintId = `${uid}-phone-hint`;
  const phoneErrId = `${uid}-phone-err`;
  const messageId = `${uid}-message`;
  const messageHintId = `${uid}-message-hint`;
  const messageErrId = `${uid}-message-err`;
  const honeypotId = `${uid}-website`;

  const errorLabel = lang === "no" ? "Feil" : "Error";

  const formContent = submitted ? (
    <div
      ref={successRef}
      tabIndex={-1}
      role="status"
      aria-live="polite"
      className={`space-y-6 text-center py-4 outline-none`}
    >
      <div
        className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${
          isModern
            ? "bg-[#E6F2EC] text-[#147A53]"
            : "bg-[#B8C49E] text-[#000000] border border-[#5D726A]"
        }`}
      >
        <CheckMarkIcon className="w-8 h-8" />
      </div>
      <div className="space-y-2">
        <h2 className={isModern ? "nm-h2" : "kr-h2-serif"}>
          {lang === "no" ? "Takk for meldingen!" : "Thank you for your message!"}
        </h2>
        <p
          className={
            isModern
              ? "nm-body-lg max-w-lg mx-auto"
              : "kr-body-lg max-w-lg mx-auto"
          }
        >
          {lang === "no"
            ? "Vi har mottatt henvendelsen din og svarer deg vanligvis innen én virkedag."
            : "We have received your message and normally reply within one business day."}
        </p>
      </div>

      <dl
        className={`max-w-lg mx-auto p-5 text-left space-y-2.5 text-[16px] ${
          isModern
            ? "bg-[#F4F5F0] border border-[#DCE2D4] rounded-xl"
            : "bg-[#EDF0E7] border border-[#5D726A] rounded-none"
        }`}
      >
        <div className="flex justify-between gap-4">
          <dt className={isModern ? "text-[#495647]" : "text-[#292823]"}>
            {lang === "no" ? "Navn:" : "Name:"}
          </dt>
          <dd className="font-semibold text-right">{submitted.name}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className={isModern ? "text-[#495647]" : "text-[#292823]"}>
            {lang === "no" ? "E-post:" : "Email:"}
          </dt>
          <dd className="font-semibold text-right break-all">{submitted.email}</dd>
        </div>
        {submitted.phone && (
          <div className="flex justify-between gap-4">
            <dt className={isModern ? "text-[#495647]" : "text-[#292823]"}>
              {lang === "no" ? "Telefon:" : "Phone:"}
            </dt>
            <dd className="font-semibold tabular-nums text-right">
              {submitted.phone}
            </dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt className={isModern ? "text-[#495647]" : "text-[#292823]"}>
            {lang === "no" ? "Tema:" : "Topic:"}
          </dt>
          <dd className="font-semibold text-right">{submitted.topicLabel}</dd>
        </div>
        <div className="pt-2 border-t border-black/10 space-y-1">
          <dt className={isModern ? "text-[#495647]" : "text-[#292823]"}>
            {lang === "no" ? "Melding:" : "Message:"}
          </dt>
          <dd className="whitespace-pre-wrap break-words text-[15px]">
            {submitted.message}
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={resetForm}
          className={
            isModern
              ? "nm-btn-secondary"
              : "kr-btn-secondary border border-[#5D726A]"
          }
        >
          {lang === "no" ? "Send en ny melding" : "Send another message"}
        </button>
        <Link
          href="/"
          className={
            isModern
              ? "nm-btn-primary"
              : "kr-btn-primary border border-[#5D726A]"
          }
        >
          <span>{lang === "no" ? "Tilbake til forsiden" : "Back to Home"}</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>
    </div>
  ) : (
    <form
      action="/api/leads"
      method="POST"
      noValidate
      aria-labelledby={headingId}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Hidden honeypot field for spam bots */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={honeypotId}>Website</label>
        <input
          id={honeypotId}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Full Name */}
      <div className="space-y-1.5">
        <label
          htmlFor={nameId}
          className={`block text-[16px] font-semibold ${
            isModern ? "text-[#1D281C]" : "text-[#000000]"
          }`}
        >
          {lang === "no" ? "Fullt navn" : "Full name"}{" "}
          <span aria-hidden="true" className="text-[#BA5B3E]">
            *
          </span>
        </label>
        <input
          ref={nameRef}
          id={nameId}
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={160}
          autoComplete="name"
          enterKeyHint="next"
          value={name}
          onChange={(e) => handleChange("name", e.target.value, setName)}
          onBlur={(e) => handleBlur("name", e.target.value)}
          aria-invalid={errors.name ? "true" : "false"}
          aria-describedby={errors.name ? nameErrId : undefined}
          placeholder={lang === "no" ? "Ola Nordmann" : "Alex Larsen"}
          className={`w-full min-h-[52px] px-4 py-3 text-[16px] sm:text-[17px] border-2 transition-colors outline-none ${
            isModern
              ? "rounded-xl bg-[#F8FAF9] text-[#1D281C] placeholder:text-[#788777] focus:border-[#243323] focus:bg-[#FFFFFF]"
              : "rounded-none bg-[#F7F7F7] text-[#000000] placeholder:text-[#6D6C66] focus:border-[#5D726A] focus:bg-[#FFFFFF]"
          } ${
            errors.name
              ? "border-[#BA5B3E] bg-[#FEF4F2] user-invalid-fallback"
              : isModern
              ? "border-[#CFD7C6]"
              : "border-[#BFBFBD]"
          }`}
        />
        {touched.name && errors.name && (
          <p
            id={nameErrId}
            className="flex items-start gap-1.5 text-[14px] font-medium text-[#BA5B3E] pt-0.5"
          >
            <AlertCircleIcon
              className="w-4 h-4 shrink-0 mt-0.5"
              label={errorLabel}
            />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor={emailId}
          className={`block text-[16px] font-semibold ${
            isModern ? "text-[#1D281C]" : "text-[#000000]"
          }`}
        >
          {lang === "no" ? "E-postadresse" : "Email address"}{" "}
          <span aria-hidden="true" className="text-[#BA5B3E]">
            *
          </span>
        </label>
        <p
          id={emailHintId}
          className={`text-[14px] ${
            isModern ? "text-[#495647]" : "text-[#5A5954]"
          }`}
        >
          {lang === "no"
            ? "Vi bruker denne for å svare på meldingen din (f.eks. navn@eksempel.no)."
            : "We use this to reply to your inquiry (e.g. name@example.com)."}
        </p>
        <input
          ref={emailRef}
          id={emailId}
          name="email"
          type="email"
          required
          maxLength={160}
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          value={email}
          onChange={(e) => handleChange("email", e.target.value, setEmail)}
          onBlur={(e) => handleBlur("email", e.target.value)}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={
            errors.email ? `${emailHintId} ${emailErrId}` : emailHintId
          }
          placeholder="navn@eksempel.no"
          className={`w-full min-h-[52px] px-4 py-3 text-[16px] sm:text-[17px] border-2 transition-colors outline-none ${
            isModern
              ? "rounded-xl bg-[#F8FAF9] text-[#1D281C] placeholder:text-[#788777] focus:border-[#243323] focus:bg-[#FFFFFF]"
              : "rounded-none bg-[#F7F7F7] text-[#000000] placeholder:text-[#6D6C66] focus:border-[#5D726A] focus:bg-[#FFFFFF]"
          } ${
            errors.email
              ? "border-[#BA5B3E] bg-[#FEF4F2] user-invalid-fallback"
              : isModern
              ? "border-[#CFD7C6]"
              : "border-[#BFBFBD]"
          }`}
        />
        {touched.email && errors.email && (
          <p
            id={emailErrId}
            className="flex items-start gap-1.5 text-[14px] font-medium text-[#BA5B3E] pt-0.5"
          >
            <AlertCircleIcon
              className="w-4 h-4 shrink-0 mt-0.5"
              label={errorLabel}
            />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      {/* Optional Phone */}
      <div className="space-y-1.5">
        <label
          htmlFor={phoneId}
          className={`block text-[16px] font-semibold ${
            isModern ? "text-[#1D281C]" : "text-[#000000]"
          }`}
        >
          {lang === "no" ? "Telefonnummer" : "Phone number"}{" "}
          <span
            className={`font-normal text-[14px] ${
              isModern ? "text-[#495647]" : "text-[#5A5954]"
            }`}
          >
            ({lang === "no" ? "valgfritt" : "optional"})
          </span>
        </label>
        <p
          id={phoneHintId}
          className={`text-[14px] ${
            isModern ? "text-[#495647]" : "text-[#5A5954]"
          }`}
        >
          {lang === "no"
            ? "Legg til 8 sifre hvis du ønsker at vi ringer deg tilbake."
            : "Add 8 digits if you prefer a phone call back."}
        </p>
        <input
          ref={phoneRef}
          id={phoneId}
          name="phone"
          type="tel"
          inputMode="tel"
          maxLength={40}
          autoComplete="tel"
          enterKeyHint="next"
          value={phone}
          onChange={(e) => handleChange("phone", e.target.value, setPhone)}
          onBlur={(e) => handleBlur("phone", e.target.value)}
          aria-invalid={errors.phone ? "true" : "false"}
          aria-describedby={
            errors.phone ? `${phoneHintId} ${phoneErrId}` : phoneHintId
          }
          placeholder={lang === "no" ? "900 12 345" : "+47 900 12 345"}
          className={`w-full min-h-[52px] px-4 py-3 text-[16px] sm:text-[17px] tabular-nums border-2 transition-colors outline-none ${
            isModern
              ? "rounded-xl bg-[#F8FAF9] text-[#1D281C] placeholder:text-[#788777] focus:border-[#243323] focus:bg-[#FFFFFF]"
              : "rounded-none bg-[#F7F7F7] text-[#000000] placeholder:text-[#6D6C66] focus:border-[#5D726A] focus:bg-[#FFFFFF]"
          } ${
            errors.phone
              ? "border-[#BA5B3E] bg-[#FEF4F2] user-invalid-fallback"
              : isModern
              ? "border-[#CFD7C6]"
              : "border-[#BFBFBD]"
          }`}
        />
        {touched.phone && errors.phone && (
          <p
            id={phoneErrId}
            className="flex items-start gap-1.5 text-[14px] font-medium text-[#BA5B3E] pt-0.5"
          >
            <AlertCircleIcon
              className="w-4 h-4 shrink-0 mt-0.5"
              label={errorLabel}
            />
            <span>{errors.phone}</span>
          </p>
        )}
      </div>

      {/* Topic (4 mutually exclusive choices -> native radio group inside fieldset + legend) */}
      <fieldset className="space-y-2.5 border-0 p-0 m-0">
        <legend
          className={`block text-[16px] font-semibold mb-2 ${
            isModern ? "text-[#1D281C]" : "text-[#000000]"
          }`}
        >
          {lang === "no" ? "Hva gjelder henvendelsen?" : "What is this about?"}
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {topics.map((item) => {
            const checked = topic === item.value;
            const radioId = `${uid}-topic-${item.value}`;
            return (
              <label
                key={item.value}
                htmlFor={radioId}
                className={`min-h-[50px] px-4 py-3 border-2 flex items-center gap-3 cursor-pointer transition-colors ${
                  isModern
                    ? checked
                      ? "rounded-xl bg-[#E7ECE0] border-[#243323] text-[#1D281C] font-semibold"
                      : "rounded-xl bg-[#F8FAF9] border-[#CFD7C6] text-[#1D281C] hover:bg-[#EEF1E9]"
                    : checked
                    ? "rounded-none bg-[#DCE2CF] border-[#5D726A] text-[#000000] font-semibold"
                    : "rounded-none bg-[#EDF0E7] border-[#BFBFBD] text-[#292823] hover:bg-[#DCE2CF]"
                }`}
              >
                <input
                  id={radioId}
                  type="radio"
                  name="topic"
                  value={item.value}
                  checked={checked}
                  onChange={() => setTopic(item.value)}
                  className="w-4 h-4 shrink-0 accent-[#243323]"
                />
                <span className="text-[15px] sm:text-[16px]">
                  {lang === "no" ? item.labelNo : item.labelEn}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Message */}
      <div className="space-y-1.5">
        <label
          htmlFor={messageId}
          className={`block text-[16px] font-semibold ${
            isModern ? "text-[#1D281C]" : "text-[#000000]"
          }`}
        >
          {lang === "no" ? "Melding" : "Message"}{" "}
          <span aria-hidden="true" className="text-[#BA5B3E]">
            *
          </span>
        </label>
        <p
          id={messageHintId}
          className={`text-[14px] ${
            isModern ? "text-[#495647]" : "text-[#5A5954]"
          }`}
        >
          {lang === "no"
            ? "Fortell oss kort hva du lurer på, så setter vi deg i kontakt med riktig person."
            : "Tell us briefly how we can help and we will route your message to the right person."}
        </p>
        <textarea
          ref={messageRef}
          id={messageId}
          name="message"
          rows={5}
          required
          minLength={5}
          maxLength={2500}
          value={message}
          onChange={(e) => handleChange("message", e.target.value, setMessage)}
          onBlur={(e) => handleBlur("message", e.target.value)}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={
            errors.message ? `${messageHintId} ${messageErrId}` : messageHintId
          }
          placeholder={
            lang === "no"
              ? "Skriv meldingen din her..."
              : "Write your message here..."
          }
          className={`w-full min-h-[140px] px-4 py-3 text-[16px] sm:text-[17px] border-2 resize-y transition-colors outline-none ${
            isModern
              ? "rounded-xl bg-[#F8FAF9] text-[#1D281C] placeholder:text-[#788777] focus:border-[#243323] focus:bg-[#FFFFFF]"
              : "rounded-none bg-[#F7F7F7] text-[#000000] placeholder:text-[#6D6C66] focus:border-[#5D726A] focus:bg-[#FFFFFF]"
          } ${
            errors.message
              ? "border-[#BA5B3E] bg-[#FEF4F2] user-invalid-fallback"
              : isModern
              ? "border-[#CFD7C6]"
              : "border-[#BFBFBD]"
          }`}
        />
        {touched.message && errors.message && (
          <p
            id={messageErrId}
            className="flex items-start gap-1.5 text-[14px] font-medium text-[#BA5B3E] pt-0.5"
          >
            <AlertCircleIcon
              className="w-4 h-4 shrink-0 mt-0.5"
              label={errorLabel}
            />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {submitError && (
        <div
          role="alert"
          className={`p-4 flex items-start gap-2.5 text-[15px] font-medium text-[#BA5B3E] border ${
            isModern
              ? "rounded-xl bg-[#FEF2F0] border-[#F0C2B9]"
              : "rounded-none bg-[#FEF4F2] border-[#BA5B3E]"
          }`}
        >
          <AlertCircleIcon
            className="w-5 h-5 shrink-0 mt-0.5"
            label={errorLabel}
          />
          <span>{submitError}</span>
        </div>
      )}

      <div className="pt-1 space-y-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className={
            isModern
              ? "nm-btn-primary w-full disabled:opacity-60"
              : "kr-btn-primary w-full border-2 border-[#5D726A] disabled:opacity-60"
          }
        >
          <span>
            {isSubmitting
              ? lang === "no"
                ? "Sender melding..."
                : "Sending message..."
              : lang === "no"
              ? "Send melding"
              : "Send message"}
          </span>
          {!isSubmitting && <ArrowRightIcon className="w-5 h-5" />}
        </button>

        <p
          className={`text-[13px] sm:text-[14px] ${
            isModern ? "text-[#495647]" : "text-[#5A5954]"
          }`}
        >
          {lang === "no" ? (
            <>
              Ved å sende inn godtar du vår{" "}
              <Link
                href="/personvern"
                className="underline font-medium hover:text-[#000000]"
              >
                personvernerklæring
              </Link>
              . Vi deler aldri e-posten din med spam-lister.
            </>
          ) : (
            <>
              By submitting you agree to our{" "}
              <Link
                href="/personvern"
                className="underline font-medium hover:text-[#000000]"
              >
                privacy policy
              </Link>
              . We never share your contact details with spam lists.
            </>
          )}
        </p>
      </div>
    </form>
  );

  const sidebarContent = (
    <aside className="space-y-4">
      <div
        className={
          isModern
            ? "nm-card p-6 space-y-4"
            : "bg-[#EDF0E7] border border-[#DCE2CF] rounded-none p-6 space-y-4"
        }
      >
        <div className="flex items-start gap-3">
          <span
            className={`w-10 h-10 flex items-center justify-center shrink-0 ${
              isModern
                ? "rounded-xl bg-[#E7ECE0] text-[#243323]"
                : "rounded-none bg-[#FFFFFF] border border-[#DCE2CF] text-[#5D726A]"
            }`}
          >
            <ClockFastIcon className="w-5 h-5" />
          </span>
          <div>
            <h2
              className={`text-[17px] font-semibold ${
                isModern ? "text-[#1D281C]" : "text-[#000000]"
              }`}
            >
              {lang === "no" ? "Raskt svar" : "Fast response"}
            </h2>
            <p
              className={`text-[15px] mt-1 leading-relaxed ${
                isModern ? "text-[#495647]" : "text-[#292823]"
              }`}
            >
              {lang === "no"
                ? "Vi leser alle henvendelser fortløpende og svarer vanligvis innen én virkedag."
                : "We read every inquiry personally and typically reply within one business day."}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 pt-3 border-t border-black/10">
          <span
            className={`w-10 h-10 flex items-center justify-center shrink-0 ${
              isModern
                ? "rounded-xl bg-[#E7ECE0] text-[#243323]"
                : "rounded-none bg-[#FFFFFF] border border-[#DCE2CF] text-[#5D726A]"
            }`}
          >
            <MailEnvelopeIcon className="w-5 h-5" />
          </span>
          <div>
            <h2
              className={`text-[17px] font-semibold ${
                isModern ? "text-[#1D281C]" : "text-[#000000]"
              }`}
            >
              {lang === "no" ? "Direkte e-post" : "Direct email"}
            </h2>
            <p
              className={`text-[15px] mt-1 ${
                isModern ? "text-[#495647]" : "text-[#292823]"
              }`}
            >
              <a
                href="mailto:kontakt@vurderboligen.no"
                className="underline font-medium hover:text-[#000000]"
              >
                kontakt@vurderboligen.no
              </a>
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 pt-3 border-t border-black/10">
          <span
            className={`w-10 h-10 flex items-center justify-center shrink-0 ${
              isModern
                ? "rounded-xl bg-[#E7ECE0] text-[#243323]"
                : "rounded-none bg-[#FFFFFF] border border-[#DCE2CF] text-[#5D726A]"
            }`}
          >
            <ShieldCheckIcon className="w-5 h-5" />
          </span>
          <div>
            <h2
              className={`text-[17px] font-semibold ${
                isModern ? "text-[#1D281C]" : "text-[#000000]"
              }`}
            >
              {lang === "no" ? "Trygt & GDPR-sikret" : "Private & GDPR safe"}
            </h2>
            <p
              className={`text-[15px] mt-1 leading-relaxed ${
                isModern ? "text-[#495647]" : "text-[#292823]"
              }`}
            >
              {lang === "no"
                ? "Meldingen din behandles konfidensielt og brukes kun til å følge opp henvendelsen din."
                : "Your message is handled confidentially and used solely to follow up on your inquiry."}
            </p>
          </div>
        </div>
      </div>

      <div
        className={
          isModern
            ? "bg-[#E7ECE0] border border-[#D4DCCB] rounded-2xl p-6 space-y-3"
            : "bg-[#DCE2CF] border border-[#5D726A] rounded-none p-6 space-y-3"
        }
      >
        <h2 className={isModern ? "nm-h3" : "kr-h3"}>
          {lang === "no"
            ? "Ønsker du gratis verdivurdering?"
            : "Looking for a free valuation?"}
        </h2>
        <p
          className={`text-[15px] leading-relaxed ${
            isModern ? "text-[#495647]" : "text-[#292823]"
          }`}
        >
          {lang === "no"
            ? "Bruk vårt raske vurderingsskjema for å bli koblet direkte med lokale meglere."
            : "Use our quick valuation form to get matched directly with local real-estate agencies."}
        </p>
        <Link
          href="/koble-til-megler?source=contact"
          rel="nofollow"
          onClick={() => trackClick("contact")}
          className={
            isModern
              ? "nm-btn-primary w-full"
              : "kr-btn-primary w-full border border-[#5D726A]"
          }
        >
          <span>
            {lang === "no" ? "Gå til verdivurdering" : "Go to valuation form"}
          </span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>
    </aside>
  );

  if (isModern) {
    return (
      <main className="bg-[#F4F5F0] py-10 sm:py-14 lg:py-16">
        <div aria-live="polite" className="visually-hidden">
          {liveAnnouncement}
        </div>
        <div className="nm-container max-w-5xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#DCE2D4] text-[15px] font-medium text-[#1D281C] hover:bg-[#E7ECE0] transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span>
                {lang === "no" ? "Tilbake til forsiden" : "Back to Home"}
              </span>
            </Link>
          </div>

          <section className="nm-card p-6 sm:p-10 space-y-3">
            <h1 id={headingId} className="nm-display text-[#1D281C]">
              {lang === "no" ? "Kontakt oss" : "Contact Us"}
            </h1>
            <p className="nm-body-lg max-w-2xl">
              {lang === "no"
                ? "Har du spørsmål om tjenesten, boligkalkulatorene, samarbeid eller personvern? Fyll ut skjemaet under, så hører du fra oss snart."
                : "Have a question about our calculators, property selling, partnerships, or privacy? Fill out the form below and we will get back to you soon."}
            </p>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <section className="lg:col-span-7 nm-card p-6 sm:p-8 lg:p-10">
              {formContent}
            </section>
            <div className="lg:col-span-5">{sidebarContent}</div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#FFFFFF] py-10 sm:py-14">
      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>
      <div className="kr-container max-w-5xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-none bg-[#EDF0E7] border border-[#DCE2CF] text-[16px] font-medium text-[#000000] hover:bg-[#DCE2CF]"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>
              {lang === "no" ? "Tilbake til forsiden" : "Back to Home"}
            </span>
          </Link>
        </div>

        <section className="bg-[#EDF0E7] border border-[#DCE2CF] rounded-none p-6 sm:p-10 space-y-3">
          <h1 id={headingId} className="kr-display-serif text-[#000000]">
            {lang === "no" ? "Kontakt oss" : "Contact Us"}
          </h1>
          <p className="kr-body-lg max-w-2xl">
            {lang === "no"
              ? "Har du spørsmål om tjenesten, boligkalkulatorene, samarbeid eller personvern? Fyll ut skjemaet under, så hører du fra oss snart."
              : "Have a question about our calculators, property selling, partnerships, or privacy? Fill out the form below and we will get back to you soon."}
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <section className="lg:col-span-7 bg-[#FFFFFF] border border-[#DCE2CF] rounded-none p-6 sm:p-8 lg:p-10">
            {formContent}
          </section>
          <div className="lg:col-span-5">{sidebarContent}</div>
        </div>
      </div>
    </main>
  );
}
