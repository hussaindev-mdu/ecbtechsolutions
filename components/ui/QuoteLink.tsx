"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import type { EnquiryType } from "@/lib/contact-schema";
import { buttonClass } from "./Button";
import { Icon, type IconName } from "./Icons";

export const PREFILL_EVENT = "ems:prefill-enquiry";

/**
 * "Get a quote" style link. Scrolls to the #contact section when it is on the
 * current page, otherwise navigates to /contact. Optionally pre-selects the
 * enquiry type in the form.
 */
export function QuoteLink({
  enquiry,
  variant = "primary",
  icon,
  className = "",
  children,
  onNavigate,
}: {
  enquiry?: EnquiryType;
  variant?: "primary" | "secondary" | "ghost";
  icon?: IconName;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const href = enquiry ? `/contact?enquiry=${encodeURIComponent(enquiry)}` : "/contact";

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate?.();
    const target = document.getElementById("contact");
    if (target) {
      if (enquiry) window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: enquiry }));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", "#contact");
    } else {
      router.push(href);
    }
  };

  return (
    <a href={href} onClick={onClick} className={buttonClass(variant, className)}>
      <span>{children}</span>
      {icon && (
        <Icon
          name={icon}
          size={16}
          className="transition-transform duration-300 ease-precise group-hover/btn:translate-x-0.5"
        />
      )}
    </a>
  );
}
