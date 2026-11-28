import { Icon, type IconName } from "./Icons";
import { Reveal } from "./Reveal";

/** Hairline grid of line-icon tiles (components and ESD categories). */
export function TileGrid({ items }: { items: { icon: IconName; label: string }[] }) {
  return (
    <ul className="grid grid-cols-2 border-l border-t border-hairline sm:grid-cols-3 lg:grid-cols-4">
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.label}
          delay={(i % 4) * 0.05}
          className="group relative flex min-h-36 flex-col justify-between border-b border-r border-hairline p-5 transition-colors duration-500 ease-precise hover:bg-surface md:min-h-44 md:p-6"
        >
          <span
            aria-hidden
            className="absolute left-0 top-0 h-px w-0 bg-accent transition-[width] duration-700 ease-precise group-hover:w-full"
          />
          <Icon name={item.icon} size={30} className="text-accent" />
          <span className="mt-6 font-display text-[0.9375rem] leading-snug text-ink md:text-base">{item.label}</span>
        </Reveal>
      ))}
    </ul>
  );
}
