"use client";

import { useRef, type FormEvent, type HTMLAttributes } from "react";
import { usePathname } from "next/navigation";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Props = HTMLAttributes<HTMLDivElement> & { [key: `data-${string}`]: string | undefined };

/**
 * Webflow form block (.w-form). Keeps Webflow's markup and messages:
 * the form posts to NEXT_PUBLIC_FORM_ENDPOINT
 * (Formspree, Make, Zapier...), then hides itself and shows .w-form-done,
 * or shows .w-form-fail on error.
 */
export default function WebflowForm({ children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  async function onSubmit(e: FormEvent<HTMLDivElement>) {
    const form = e.target as HTMLFormElement;
    if (form.tagName !== "FORM") return;
    e.preventDefault();
    const root = ref.current!;
    const done = root.querySelector<HTMLElement>(".w-form-done");
    const fail = root.querySelector<HTMLElement>(".w-form-fail");
    const submit = form.querySelector<HTMLInputElement>('input[type="submit"]');
    const label = submit?.value;
    if (fail) fail.style.display = "none";
    if (submit?.dataset.wait) submit.value = submit.dataset.wait;

    const data = new FormData(form);
    data.append("_form", form.dataset.name || form.getAttribute("name") || "Form");
    data.append("_page", pathname);
    try {
      // No endpoint configured: show the error message instead of losing the submission silently
      if (!ENDPOINT) throw new Error("NEXT_PUBLIC_FORM_ENDPOINT is not set");
      const res = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: data });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      form.style.display = "none";
      if (done) done.style.display = "block";
    } catch {
      if (fail) fail.style.display = "block";
    } finally {
      if (submit && label) submit.value = label;
    }
  }

  return (
    <div ref={ref} {...rest} onSubmit={onSubmit}>
      {children}
    </div>
  );
}
