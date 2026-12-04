import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

export const alt = "Case studies by Priyanshu Shroti: real incidents found and fixed, written up as engineering notes.";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({
    kicker: "Case studies",
    title: "Real incidents I found and fixed.",
    subtitle: "Symptom, cause, fix, how I verified it, and what stops it coming back.",
    chips: ["Payments", "Security", "Reliability", "Infrastructure"],
  });
}
