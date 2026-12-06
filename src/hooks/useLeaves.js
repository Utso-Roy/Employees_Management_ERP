// src/hooks/useLeaves.js
import { useMemo } from 'react';
import useWorkspaceRead from './useWorkspaceRead';
import useWorkspace from "../layouts/useWorkspace";
import * as leaveService from "../services/leaveService";

async function readBalance(params, accountId) {
  return (await leaveService.getBalanceSummary(params, accountId)).data;
}

export default function useLeaves(year) {
  const { employees, leaves, leaveTypes, accountId, commit } = useWorkspace();
  const params = useMemo(() => ({ year }), [year]);
  const balance = useWorkspaceRead(readBalance, params);
  return {
    balance,
    employees,
    leaves,
    leaveTypes,
    async applyLeave(values) {
      const leaveTypeId = leaveTypes.find(({ name }) => name === values.type)?.id;
      const { data } = await leaveService.create({ ...values, leaveTypeId }, accountId);
      commit("leaves", (rows) => [data, ...rows]);
      return data;
    },
    async decideLeave(id, status) {
      const change = status === "Approved" ? leaveService.approveLeave : leaveService.rejectLeave;
      const { data } = await change(id, accountId);
      commit("leaves", (rows) => rows.map((row) => row.id === data.id ? data : row));
      return data;
    },
  };
}
