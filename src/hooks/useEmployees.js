// src/hooks/useEmployees.js
import useWorkspace from "../layouts/useWorkspace";
import * as employeeService from "../services/employeeService";

export default function useEmployees() {
  const { employees, departments, accountId, commit } = useWorkspace();
  return {
    employees,
    departments,
    async saveEmployee(values) {
      const departmentId = departments.find(({ name }) => name === values.department)?.id;
      const previous = employees.find(({ id }) => id === values.id);
      const sameDesignation = previous?.designation === values.designation && previous?.department === values.department;
      const payload = { ...values, departmentId, designationId: sameDesignation ? values.designationId : undefined };
      const { data } = values.id == null
        ? await employeeService.create(payload, accountId)
        : await employeeService.update(values.id, payload, accountId);
      commit("employees", (rows) => values.id == null
        ? [data, ...rows]
        : rows.map((row) => row.id === data.id ? data : row));
      return data;
    },
    async removeEmployees(ids) {
      await employeeService.removeMany(ids, accountId);
      const removed = new Set(ids);
      commit("employees", (rows) => rows.filter(({ id }) => !removed.has(id)));
    },
  };
}
