import { WorkspaceDetails } from "@/features/workspaces/components/workspace-details.client";

export default async function WorkspacePage({ params }: { params: Promise<{ workspaceId: string }> }) {
  const { workspaceId } = await params;
  return <WorkspaceDetails workspaceId={workspaceId} />;
}
