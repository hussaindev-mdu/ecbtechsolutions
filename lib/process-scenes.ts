/**
 * The 13 scenes of the process viewer (opened with "See our process").
 * Order matches the video; each scene has FRAMES_PER_SCENE frames in /public/process-v1.
 * Edit the text freely; keep the order.
 */
export interface ProcessScene {
  id: string;
  /** Short name for tiles and the stepper. */
  short: string;
  /** Main title. */
  title: string;
  /** Secondary line shown under the title. */
  subtitle?: string;
  /** One or two sentences about the stage. */
  text: string;
}

export const processScenes: ProcessScene[] = [
  {
    id: "design",
    short: "PCB Design",
    title: "PCB Design",
    subtitle: "Engineering & Development",
    text: "Engineers turn your requirements into a schematic and a manufacturable PCB layout, reviewed before anything is built.",
  },
  {
    id: "fabrication",
    short: "PCB Fabrication",
    title: "PCB Fabrication",
    subtitle: "Bare Board Manufacturing",
    text: "Copper-clad laminate is imaged, etched, plated and drilled to produce the bare board.",
  },
  {
    id: "loader",
    short: "PCB Loader",
    title: "Automatic PCB Loader",
    text: "Bare boards are fed automatically from a magazine onto the SMT line's conveyor.",
  },
  {
    id: "printer",
    short: "Paste Printer",
    title: "Automatic Solder Paste Printer",
    text: "Solder paste is printed onto every pad through a precision stencil.",
  },
  {
    id: "spi",
    short: "3D SPI",
    title: "3D SPI",
    subtitle: "Solder Paste Inspection",
    text: "3D inspection measures the volume, height and area of each paste deposit before any component is placed.",
  },
  {
    id: "pick-place",
    short: "Pick & Place",
    title: "High-Speed Pick & Place Machine",
    subtitle: "10 Nozzles",
    text: "A 10-nozzle placement head picks components from reels and places them on the board at high speed.",
  },
  {
    id: "reflow",
    short: "Reflow Oven",
    title: "Reflow Oven",
    subtitle: "Automatic Soldering",
    text: "A multi-zone oven (preheat, soak, reflow and cool) melts the paste into strong, reliable solder joints.",
  },
  {
    id: "aoi",
    short: "3D AOI",
    title: "3D AOI",
    subtitle: "Automated Optical Inspection",
    text: "Automated optical inspection checks placement, polarity and solder joints on every board.",
  },
  {
    id: "unloader",
    short: "PCB Unloader",
    title: "Automatic PCB Unloader",
    text: "Inspected boards are collected into racks, ready for the next stage.",
  },
  {
    id: "through-hole",
    short: "Through-Hole",
    title: "Through-Hole Component Assembly",
    text: "Connectors and larger parts that need extra mechanical strength are soldered by hand.",
  },
  {
    id: "quality",
    short: "Quality Check",
    title: "Manual Quality Checking",
    text: "Trained operators inspect each board under magnification and record the result.",
  },
  {
    id: "fct",
    short: "Functional Test",
    title: "Functional Testing",
    subtitle: "FCT",
    text: "Each board is powered up and tested on a test fixture to confirm it works as designed.",
  },
  {
    id: "packing",
    short: "Packing & Dispatch",
    title: "ESD-Safe Packing & Dispatch",
    text: "Boards go into ESD-safe bags, are cushioned, boxed, sealed and labelled, then dispatched.",
  },
];
