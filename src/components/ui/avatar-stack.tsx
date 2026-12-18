"use client";

import { Avatar, Tooltip } from "antd";

export interface AvatarMember {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface AvatarStackProps {
  members: AvatarMember[];
  maxCount?: number;
  size?: number;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function AvatarStack({
  members,
  maxCount = 4,
  size = 28,
}: AvatarStackProps) {
  return (
    <Avatar.Group
      max={{
        count: maxCount,
        style: {
          backgroundColor: "var(--of-internal-bg)",
          color: "var(--of-internal-fg)",
          fontSize: 11,
          fontWeight: 600,
        },
      }}
      size={size}
    >
      {members.map((member) => (
        <Tooltip key={member.id} title={member.name}>
          <Avatar
            src={member.avatarUrl}
            style={{
              backgroundColor: "var(--of-primary)",
              color: "var(--of-on-primary)",
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            {getInitials(member.name)}
          </Avatar>
        </Tooltip>
      ))}
    </Avatar.Group>
  );
}
