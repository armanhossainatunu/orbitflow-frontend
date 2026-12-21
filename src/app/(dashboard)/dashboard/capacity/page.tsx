import type { Metadata } from "next";
import { TeamCapacityHeatmap } from "@/features/time-entries";

export const metadata: Metadata = {
  title: "Team Capacity | OrbitFlow",
};

export default function TeamCapacityPage() {
  return <TeamCapacityHeatmap />;
}
