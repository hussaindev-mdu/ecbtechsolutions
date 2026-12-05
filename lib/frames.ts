import manifest from "@/public/frames-manifest.json";
import { asset } from "./base-path";

/** Frame data is read from /public/frames-manifest.json at build time. Never hard-code counts. */
export type SequenceName = "pcb" | "line";
export type FrameSize = "desktop" | "mobile";

export interface SequenceInfo {
  count: number;
  width: number;
  height: number;
  urls: string[];
}

function formatPattern(pattern: string, size: FrameSize, index: number) {
  return asset(pattern
    .replace("{size}", size)
    .replace(/\{index:(\d+)\}/, (_, pad: string) => String(index).padStart(Number(pad), "0"))
    .replace("{index}", String(index)));
}

export function getSequence(name: SequenceName, size: FrameSize): SequenceInfo {
  const seq = manifest[name];
  const dims = seq.sizes[size];
  const urls = Array.from({ length: seq.count }, (_, i) => formatPattern(seq.pattern, size, i + 1));
  return { count: seq.count, width: dims.width, height: dims.height, urls };
}

export function firstFrame(name: SequenceName, size: FrameSize) {
  return formatPattern(manifest[name].pattern, size, 1);
}

/** URL of a specific frame (1-based index), e.g. for photographic crops on other sections. */
export function frameUrl(name: SequenceName, size: FrameSize, index: number) {
  return formatPattern(manifest[name].pattern, size, index);
}

export function frameCount(name: SequenceName) {
  return manifest[name].count;
}

export const finishedImage = asset(manifest.pcb.finished);
export const pageBackground = manifest.background;
