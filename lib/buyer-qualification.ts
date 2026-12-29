export const BUDGET_OPTIONS = ["Below ₹42 lakh", "₹42–60 lakh", "₹60 lakh–₹1 crore", "Above ₹1 crore", "Undecided — please advise"];
export const LOCATION_OPTIONS = ["Yes, Dharwad suits me", "Open to Hubli and Dharwad", "I need more location details", "I only want Hubli"];
export const TIMELINE_OPTIONS = ["Within 3 months", "3–6 months", "Later than 6 months", "Undecided — exploring options"];

export function buyerQualificationError(body: Record<string, unknown>): string | null {
  // Preserve older open forms and brochure requests; new forms carry this version.
  if (body.qualification_version == null) return null;
  if (body.qualification_version !== "2026-12-01") return "Please refresh the form and try again.";
  if (!BUDGET_OPTIONS.includes(body.budget as string)) return "Please choose your plot budget.";
  if (!LOCATION_OPTIONS.includes(body.location_fit as string)) return "Please choose your preferred location.";
  if (!TIMELINE_OPTIONS.includes(body.purchase_timeline as string)) return "Please choose your purchase timeline.";
  return null;
}

export function buyerFollowUp(body: Record<string, unknown>): string {
  if (body.budget === "Below ₹42 lakh" || body.location_fit === "I only want Hubli") return "Discuss budget/location mismatch before arranging a visit";
  if (body.requirement === "Digital Brochure Download") return "Brochure only. Confirm purchase interest before offering a visit. Respect contact preferences.";
  const next = body.requirement === "Site Visit Request"
    ? "Agree a time and pickup. Mark attendance only after the visit."
    : "Offer a written cost breakdown and two possible tour times.";
  return "Assign an owner. Aim to call within 5 minutes in business hours unless another time was requested. Confirm ₹42 lakh land budget, Kelgeri in Dharwad and purchase timing. " + next + " Log outcome and next action. Respect opt-outs.";
}
