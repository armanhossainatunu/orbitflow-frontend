"use client";

import dynamic from "next/dynamic";
import { LoadingSkeleton } from "@/components/ui";

const LazyKanbanBoard = dynamic(
  () => import("./TaskKanbanBoard").then((mod) => mod.TaskKanbanBoard),
  {
    ssr: false,
    loading: () => <LoadingSkeleton variant="table" rows={6} />,
  },
);

export function ProjectBoardClient({ projectId }: { projectId: string }) {
  return <LazyKanbanBoard projectId={projectId} />;
}
