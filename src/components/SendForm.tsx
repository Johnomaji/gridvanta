"use client";

import { useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { site } from "@/site";

type Status = "idle" | "sending" | "sent" | "error";

const siteEmail = "email" in site && typeof site.email === "string" ? site.email : "";
const sitePhone = "phone" in site && typeof site.phone === "string" ? site.phone : "";
const sitePhoneHref =
  "phoneHref" in site && typeof site.phoneHref === "string" ? site.phoneHref : "";

type Props = Omit<ComponentProps<"form">, "onSubmit" | "children"> & {
  /** Names the form in the email subject, for example "Pilot request". */
  form: string;
  children: ReactNode;
  /** Classes for the status message under the form. */
  statusClassName?: string;
  /** What to say once the message is sent. */
  successText?: string;
};

/**
 * Sends the form to /api/contact, which emails it to the site's shared mailbox, and shows the
 * result in place. While it sends, every field and button inside is disabled.
 */
export function SendForm({
  form,
  children,
  className,
  statusClassName,
  successText = "Thank you. Your message has been sent and we will reply by email soon.",
  ...props
}: Props) {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const data = new FormData(element);
    data.set("_form", form);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", { method: "POST", body: data });
      if (!response.ok) throw new Error(String(response.status));
      element.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className={className} aria-busy={status === "sending"} {...props}>
      <fieldset disabled={status === "sending"} className="contents">
        {children}
      </fieldset>
      {/* Hidden from people; bots that fill it in are ignored. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute h-px w-px overflow-hidden opacity-0"
        style={{ left: "-9999px" }}
      />
      <p role="status" aria-live="polite" className={statusClassName}>
        {status === "sending" && "Sending…"}
        {status === "sent" && successText}
        {status === "error" && (
          <>
            Sorry, the message could not be sent.{" "}
            {siteEmail ? (
              <>
                Please email us at{" "}
                <a href={`mailto:${siteEmail}`} className="underline underline-offset-2">
                  {siteEmail}
                </a>
                .
              </>
            ) : sitePhone ? (
              <>
                Please call us on{" "}
                <a href={sitePhoneHref} className="underline underline-offset-2">
                  {sitePhone}
                </a>
                .
              </>
            ) : (
              "Please try again in a moment."
            )}
          </>
        )}
      </p>
    </form>
  );
}
