import { stepperSteps, type ProcessStep } from "@/lib/process-steps";

/** Smooth-scrolls a pinned line sequence (by section id) to a stage, 30% into its range. */
export function seekToStep(sectionId = "process", step: ProcessStep = stepperSteps[0]) {
  const section = document.getElementById(sectionId);
  if (!section || section.offsetParent === null) return false;
  const top = section.getBoundingClientRect().top + window.scrollY;
  const distance = section.offsetHeight - window.innerHeight;
  const target = top + (step.start + (step.end - step.start) * 0.3) * distance;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  return true;
}
