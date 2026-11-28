/**
 * Captions for the SMT line flythrough in the home page hero.
 *
 * `start` and `end` are fractions (0–1) of the pinned scroll distance.
 * Tune them so each caption appears while its machine is on screen:
 * run `npm run dev`, open /?debug, and the overlay shows the live progress value.
 *
 * Entries with a `step` number appear in the bottom stepper; the intro and outro do not.
 */
export interface ProcessStep {
  id: string;
  step?: string;
  title: string;
  text: string;
  start: number;
  end: number;
  cta?: boolean;
}

export const processSteps: ProcessStep[] = [
  {
    id: "line",
    title: "The complete line",
    text: "Our SMT line, from loading to final inspection.",
    start: 0,
    end: 0.12,
  },
  {
    id: "loading",
    step: "01",
    title: "Board loading",
    text: "Bare PCBs are fed automatically into the line.",
    start: 0.12,
    end: 0.25,
  },
  {
    id: "printing",
    step: "02",
    title: "Solder paste printing",
    text: "Paste is printed onto every pad through a precision stencil.",
    start: 0.25,
    end: 0.38,
  },
  {
    id: "spi",
    step: "03",
    title: "Paste inspection (SPI)",
    text: "3D inspection checks every deposit before placement.",
    start: 0.38,
    end: 0.48,
  },
  {
    id: "placement",
    step: "04",
    title: "Pick & place",
    text: "High-speed placement of components, from tiny passives to fine-pitch ICs.",
    start: 0.48,
    end: 0.66,
  },
  {
    id: "reflow",
    step: "05",
    title: "Reflow soldering",
    text: "A multi-zone oven forms strong, reliable solder joints.",
    start: 0.66,
    end: 0.78,
  },
  {
    id: "aoi",
    step: "06",
    title: "AOI inspection",
    text: "Automated optical inspection checks every board.",
    start: 0.78,
    end: 0.9,
  },
  {
    id: "dispatch",
    title: "Ready for dispatch",
    text: "Finished, inspected boards, ready to ship.",
    start: 0.9,
    end: 1,
    cta: true,
  },
];

export const stepperSteps = processSteps.filter((s) => s.step);
