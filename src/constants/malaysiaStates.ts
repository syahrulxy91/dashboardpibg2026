export const MALAYSIA_STATES = [
  "Johor",
  "Kedah",
  "Kelantan",
  "Melaka",
  "Negeri Sembilan",
  "Pahang",
  "Perak",
  "Perlis",
  "Pulau Pinang",
  "Sabah",
  "Sarawak",
  "Selangor",
  "Terengganu",
  "Wilayah Persekutuan Kuala Lumpur",
  "Wilayah Persekutuan Labuan",
  "Wilayah Persekutuan Putrajaya"
] as const;

export type MalaysiaState = typeof MALAYSIA_STATES[number];

/**
 * Normalizes short/legacy state names to their standard full names in Bahasa Melayu.
 */
export function normalizeStateName(state: string): string {
  const normalized = state.trim();
  if (/^Kuala Lumpur$/i.test(normalized) || /^WP Kuala Lumpur$/i.test(normalized)) {
    return "Wilayah Persekutuan Kuala Lumpur";
  }
  if (/^Labuan$/i.test(normalized) || /^WP Labuan$/i.test(normalized)) {
    return "Wilayah Persekutuan Labuan";
  }
  if (/^Putrajaya$/i.test(normalized) || /^WP Putrajaya$/i.test(normalized)) {
    return "Wilayah Persekutuan Putrajaya";
  }
  return normalized;
}
