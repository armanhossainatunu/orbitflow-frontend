"use client";

import dynamic from "next/dynamic";
import { LoadingSkeleton } from "@/components/ui";

const LazyTimelineView = dynamic(
  () => import("./TaskTimelineView").then((mod) => mod.TaskTimelineView),
  {
    ssr: false,
    loading: () => <LoadingSkeleton variant="table" rows={6} />,
  },
);

export function ProjectTimelineClient({ projectId }: { projectId: string }) {
  return <LazyTimelineView projectId={projectId} />;
}
