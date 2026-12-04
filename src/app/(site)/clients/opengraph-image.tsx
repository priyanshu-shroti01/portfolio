import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

export const alt = "For clients: Priyanshu Shroti builds websites, WHMCS and WordPress modules, payment and WhatsApp integrations and AI agents.";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({
    kicker: "For clients",
    title: "Need something built? I take freelance projects.",
    subtitle: "Scoped in writing, tested before launch, supported after it.",
    chips: ["Websites", "WHMCS modules", "Payments", "AI agents"],
  });
}
