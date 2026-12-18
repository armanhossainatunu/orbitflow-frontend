import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface UiState {
  sidebarCollapsed: boolean;
  activeOrgId: string | null;
  activeWorkspaceId: string | null;
}

const initialState: UiState = {
  sidebarCollapsed: false,
  activeOrgId: null,
  activeWorkspaceId: null,
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed(state, action: PayloadAction<boolean>) {
      state.sidebarCollapsed = action.payload;
    },
    setActiveOrgId(state, action: PayloadAction<string | null>) {
      state.activeOrgId = action.payload;
      if (state.activeWorkspaceId !== null) {
        state.activeWorkspaceId = null;
      }
    },
    setActiveWorkspaceId(state, action: PayloadAction<string | null>) {
      state.activeWorkspaceId = action.payload;
    },
    resetUiState() {
      return initialState;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarCollapsed,
  setActiveOrgId,
  setActiveWorkspaceId,
  resetUiState,
} = uiSlice.actions;

export const selectSidebarCollapsed = (state: { ui: UiState }): boolean =>
  state.ui.sidebarCollapsed;

export const selectActiveOrgId = (state: { ui: UiState }): string | null =>
  state.ui.activeOrgId;

export const selectActiveWorkspaceId = (state: { ui: UiState }): string | null =>
  state.ui.activeWorkspaceId;

export default uiSlice.reducer;
