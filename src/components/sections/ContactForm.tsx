"use client";

import { SendForm } from "../SendForm";

const field =
  "mt-2 block w-full border border-line bg-bg px-4 py-3.5 text-[16px] text-text transition-colors outline-none focus:border-volt";

/** Sends the message to the team by email through /api/contact. */
export function ContactForm() {
  return (
    <SendForm
      form="Gridvanta enquiry"
      className="relative grid gap-5"
      statusClassName="min-h-6 text-[15px] text-mut"
      successText="Thank you. Your message has been sent and we will reply within two working days."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-[14px] font-medium">
          First name
          <input name="firstName" required autoComplete="given-name" className={field} />
        </label>
        <label className="text-[14px] font-medium">
          Last name
          <input name="lastName" required autoComplete="family-name" className={field} />
        </label>
      </div>
      <label className="text-[14px] font-medium">
        Email
        <input type="email" name="email" required autoComplete="email" className={field} />
      </label>
      <label className="text-[14px] font-medium">
        I’m reaching out about
        <select name="topic" className={field}>
          <option>A pilot project</option>
          <option>A partnership</option>
          <option>Investment</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="text-[14px] font-medium">
        Message
        <textarea name="message" rows={4} required className={field} />
      </label>
      <button
        type="submit"
        className="mt-1 inline-flex min-h-13 cursor-pointer items-center justify-center border border-text bg-text px-7 font-mono text-[12px] font-medium tracking-[0.16em] text-bg uppercase transition-colors hover:border-volt hover:bg-volt hover:text-ink"
      >
        Send message →
      </button>
    </SendForm>
  );
}
