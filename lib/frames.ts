import manifest from "@/public/frames-manifest.json";
import { asset } from "./base-path";

/** Process frames: read from /public/frames-manifest.json, never hard-coded. */
export type FrameSize = "desktop" | "mobile";

const { pattern, thumbPattern, framesPerScene, scenes } = manifest.process;

export const FRAMES_PER_SCENE = framesPerScene;
export const SCENE_COUNT = scenes;
export const pageBackground = manifest.background;

const fill = (tpl: string, scene: number, index: number, size?: FrameSize) =>
  tpl
    .replace("{size}", size ?? "")
    .replace(/\{scene:(\d+)\}/, (_, pad: string) => String(scene).padStart(Number(pad), "0"))
    .replace("{index}", String(index));

/** URL of one frame. `scene` is 0-based, `frame` is 0-based. */
export function sceneFrameUrl(scene: number, frame: number, size: FrameSize) {
  return asset(fill(pattern, scene + 1, frame + 1, size));
}

/** Small preview image for a scene (0-based). */
export function sceneThumbUrl(scene: number) {
  return asset(fill(thumbPattern, scene + 1, 1));
}
