import type { Metadata } from "next";
import { JourneyExperience } from "./journey-experience";

export const metadata: Metadata = {
  title: "The Fox Family Journey",
  description:
    "An evidence-led journey from Birmingham iron merchants to Birkenhead, Manila, Legaspi and the Isle of Man.",
};

export default function Home() {
  return <JourneyExperience />;
}
