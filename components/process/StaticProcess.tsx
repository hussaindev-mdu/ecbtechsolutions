import { ArtImage } from "@/components/ui/ArtImage";
import { firstFrame, getSequence } from "@/lib/frames";
import { processSteps } from "@/lib/process-steps";

/** Reduced-motion version of the line flythrough: first frame plus the stages as a list. */
export function StaticProcess() {
  const { width, height } = getSequence("line", "desktop");
  return (
    <section aria-label="SMT process stages" className="hidden pb-24 motion-reduce:block">
      <div className="container-x">
        <div className="overflow-hidden rounded-[3px] border border-hairline">
          <ArtImage
            desktop={firstFrame("line", "desktop")}
            mobile={firstFrame("line", "mobile")}
            width={width}
            height={height}
            alt="Our complete SMT assembly line, from loader to unloader"
            className="h-auto w-full"
          />
        </div>
        <ol className="mt-14 grid gap-0 border-t border-hairline">
          {processSteps.map((s) => (
            <li key={s.id} className="grid gap-2 border-b border-hairline py-7 md:grid-cols-12 md:gap-8">
              <span className="font-mono text-sm text-accent md:col-span-2">{s.step ?? "—"}</span>
              <h2 className="text-xl font-medium md:col-span-4">{s.title}</h2>
              <p className="leading-relaxed md:col-span-6">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
