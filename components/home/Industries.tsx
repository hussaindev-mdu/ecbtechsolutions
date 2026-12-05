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
          <ul className="flex flex-wrap gap-2.5">
            {industries.map((name) => (
              <li
                key={name}
                className="group flex items-center gap-2.5 rounded-full border border-hairline-strong bg-surface/50 px-5 py-2.5 text-sm text-ink transition-[border-color,background-color] duration-300 hover:border-accent hover:bg-surface"
              >
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-teal transition-transform duration-300 group-hover:scale-150" />
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
