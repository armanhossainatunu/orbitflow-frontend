"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { useMyOrganizations } from "@/features/organizations/hooks/use-organizations";
import type { OrganizationWithRole } from "@/features/organizations/types/organizations.types";

interface OrganizationScope {
  organizations: OrganizationWithRole[];
  organization?: OrganizationWithRole;
  isPending: boolean;
  error: Error | null;
  selectOrganization: (id: string) => void;
  refresh: () => void;
}

const ScopeContext = createContext<OrganizationScope | null>(null);
const selectionKey = "orbitflow_organization_id";

export function OrganizationScopeProvider({ children }: { children: ReactNode }) {
  const query = useMyOrganizations();
  const [selectedId, setSelectedId] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const organizations = query.data ?? [];
  const organization = organizations.find((item) => item.id === selectedId);

  useEffect(() => {
    try {
      setSelectedId(window.localStorage.getItem(selectionKey) ?? "");
    } catch {
      // The selection still works for this session when storage is unavailable.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || !query.data?.length) return;
    const next = query.data.find((item) => item.id === selectedId)?.id ?? query.data[0].id;
    if (next !== selectedId) setSelectedId(next);
    try {
      window.localStorage.setItem(selectionKey, next);
    } catch {
      // Keep the in-memory selection.
    }
  }, [hydrated, query.data, selectedId]);

  function selectOrganization(id: string) {
    setSelectedId(id);
    try {
      window.localStorage.setItem(selectionKey, id);
    } catch {
      // Keep the in-memory selection.
    }
  }

  const isPending = !hydrated || query.isPending || Boolean(organizations.length && !organization);
  return (
    <ScopeContext.Provider value={{ organizations, organization, isPending, error: query.error, selectOrganization, refresh: () => { void query.refetch(); } }}>
      {children}
    </ScopeContext.Provider>
  );
}

export function useOrganizationScope() {
  const scope = useContext(ScopeContext);
  if (!scope) throw new Error("Organization scope is unavailable");
  return scope;
}
