"use client";

import { useRef, type FormEvent, type HTMLAttributes } from "react";
import { usePathname } from "next/navigation";

type Props = HTMLAttributes<HTMLDivElement> & { [key: `data-${string}`]: string | undefined };

/**
 * Webflow form block (.w-form). Keeps Webflow's markup and messages:
 * the form posts to /api/forms, then hides itself and shows .w-form-done,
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

    const fields: Record<string, string> = {};
    new FormData(form).forEach((v, k) => {
      fields[k] = String(v);
    });
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.dataset.name || form.getAttribute("name"),
          page: pathname,
          elementId: form.dataset.wfElementId,
          fields,
        }),
      });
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
