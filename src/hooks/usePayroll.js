// src/hooks/usePayroll.js
import useWorkspace from "../layouts/useWorkspace";
import { generatePayslip } from "../services/payrollService";

export default function usePayroll() {
  const { payroll, accountId } = useWorkspace();
  return {
    payroll,
    async getPayslip(id) {
      return (await generatePayslip(id, accountId)).data;
    },
  };
}
