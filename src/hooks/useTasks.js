// src/hooks/useTasks.js
import useWorkspace from "../layouts/useWorkspace";
import * as taskService from "../services/taskService";

export default function useTasks() {
  const { employees, tasks, accountId, commit } = useWorkspace();
  return {
    employees,
    tasks,
    async createTask(values) {
      const { data } = await taskService.create(values, accountId);
      commit("tasks", (rows) => [data, ...rows]);
      return data;
    },
  };
}
