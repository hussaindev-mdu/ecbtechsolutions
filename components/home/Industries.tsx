import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

/** PLACEHOLDER: edit this list to match the industries you actually serve. */
const industries = [
  "Automotive",
  "Industrial automation",
  "Consumer electronics",
  "Medical devices",
  "Power electronics",
  "IoT",
  "Telecom",
];

export function Industries() {
  return (
    <section aria-labelledby="industries-title" className="border-t border-hairline py-20 md:py-24">
      <div className="container-x grid gap-10 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-4">
          <p className="label flex items-center gap-3 text-accent">
            <span aria-hidden className="h-px w-6 bg-accent" />
            Industries served
          </p>
          <h2 id="industries-title" className="mt-5 text-2xl leading-tight font-medium md:text-3xl">
            Boards for every kind of product.
          </h2>
        </Reveal>
        <Reveal className="md:col-span-8" delay={0.08}>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {industries.map((name, i) => (
              <li
                key={name}
                className="spot group relative overflow-hidden rounded-xl border border-hairline bg-surface/60 p-5 transition-[border-color,transform] duration-500 ease-precise hover:-translate-y-0.5 hover:border-hairline-strong"
              >
                <span className="text-brand-gradient font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-6 text-[0.9375rem] font-medium text-ink">{name}</p>
              </li>
            ))}
            <li className="col-span-2 sm:col-span-1">
              <Link
                href="/contact"
                className="spot group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-hairline-strong p-5 transition-colors duration-500 hover:border-accent"
              >
                <span className="label text-accent">Something else?</span>
                <span className="mt-6 flex items-center justify-between text-[0.9375rem] font-medium text-ink">
                  Tell us about your product
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
