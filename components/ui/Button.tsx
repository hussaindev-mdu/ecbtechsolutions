import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./Icons";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-medium text-[0.9375rem] leading-none transition-[background-color,border-color,color,transform] duration-300 ease-precise select-none disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "h-12 px-6 rounded-[3px] bg-accent text-white hover:bg-accent-strong active:translate-y-px",
  secondary:
    "h-12 px-6 rounded-[3px] border border-hairline-strong text-ink hover:border-accent hover:text-white active:translate-y-px",
  ghost: "h-10 px-0 text-ink hover:text-accent",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

function Trail({ icon }: { icon?: IconName }) {
  if (!icon) return null;
  return (
    <Icon
      name={icon}
      size={16}
      className="transition-transform duration-300 ease-precise group-hover/btn:translate-x-0.5"
    />
  );
}

export function ButtonLink({
  variant = "primary",
  icon,
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; icon?: IconName; children: ReactNode }) {
  return (
    <Link className={buttonClass(variant, className)} {...props}>
      <span>{children}</span>
      <Trail icon={icon} />
    </Link>
  );
}

export function Button({
  variant = "primary",
  icon,
  className = "",
  children,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; icon?: IconName }) {
  return (
    <button className={buttonClass(variant, className)} {...props}>
      <span>{children}</span>
      <Trail icon={icon} />
    </button>
  );
}
