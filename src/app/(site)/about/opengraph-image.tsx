import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

export const alt = "About Priyanshu Shroti, full-stack and backend engineer from India.";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({
    kicker: "About",
    title: "Hi, I'm Priyanshu.",
    subtitle: "Full-stack and backend engineer from India. Open to full-time roles and freelance projects.",
    chips: ["B.Tech. CSE", "GD Goenka University"],
  });
}
