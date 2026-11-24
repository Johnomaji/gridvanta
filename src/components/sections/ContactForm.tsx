"use client";

import type { FormEvent } from "react";
import { site } from "@/site";

const field =
  "mt-2 block w-full rounded-xl border border-line bg-bg px-4 py-3 text-[16px] text-text transition-colors outline-none focus:border-volt";

/** Opens the visitor's email app with the message filled in, as the original page did. */
export function ContactForm() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const topic = String(d.get("t"));
    const body = `Name: ${d.get("f")} ${d.get("l")}\nEmail: ${d.get("e")}\nTopic: ${topic}\n\n${d.get("m")}`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Gridvanta enquiry: ${topic}`)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-[14px] font-medium">
          First name
          <input name="f" required autoComplete="given-name" className={field} />
        </label>
        <label className="text-[14px] font-medium">
          Last name
          <input name="l" required autoComplete="family-name" className={field} />
        </label>
      </div>
      <label className="text-[14px] font-medium">
        Email
        <input type="email" name="e" required autoComplete="email" className={field} />
      </label>
      <label className="text-[14px] font-medium">
        I’m reaching out about
        <select name="t" className={field}>
          <option>A pilot project</option>
          <option>A partnership</option>
          <option>Investment</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="text-[14px] font-medium">
        Message
        <textarea name="m" rows={4} required className={field} />
      </label>
      <button
        type="submit"
        className="mt-1 inline-flex min-h-13 items-center justify-center rounded-full bg-text px-7 text-[16px] font-semibold text-bg transition-colors hover:bg-volt hover:text-ink"
      >
        Send message →
      </button>
    </form>
  );
}
