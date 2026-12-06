// src/hooks/useReports.js
import { useMemo } from "react";
import { getAll } from "../services/reportService";
import loadAllRecords from "../services/loadAllRecords";
import useWorkspaceRead from "./useWorkspaceRead";

function readReports(params, accountId) {
  return loadAllRecords(getAll, params, accountId);
}

export default function useReports(from, to, department) {
  const params = useMemo(() => ({ from, to, department }), [from, to, department]);
  return useWorkspaceRead(readReports, params);
}
