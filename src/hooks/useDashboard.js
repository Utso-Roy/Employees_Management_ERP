// src/hooks/useDashboard.js
import { useMemo } from "react";
import { getSummary } from "../services/dashboardService";
import useWorkspaceRead from "./useWorkspaceRead";

async function readSummary(params, accountId) {
  return (await getSummary(params, accountId)).data;
}

export default function useDashboard(days) {
  const params = useMemo(() => ({ days }), [days]);
  return useWorkspaceRead(readSummary, params);
}
