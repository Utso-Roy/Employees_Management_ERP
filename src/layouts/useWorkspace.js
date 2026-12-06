// src/layouts/useWorkspace.js
import { createContext, useContext } from "react";

export const WorkspaceContext = createContext(null);

export default function useWorkspace() {
  return useContext(WorkspaceContext);
}
