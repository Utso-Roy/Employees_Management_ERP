// src/services/taskService.js
/**
 * TABLE: tasks, performance_reviews (see src/database/schema.sql)
 * Endpoint: GET /api/tasks
 * DB columns: title, description, assignee_id, priority, due_date, progress, status, rating
 * Frontend fields: title, description, employeeId, assignee, priority, due, progress, status, rating
 * বাংলা: এই ফাইল কাজ, দায়িত্বপ্রাপ্ত কর্মী ও অগ্রগতির তথ্য পরিচালনা করে।
 */
import mockCrud, { matchesFields, withEmployee } from "./mockCrud";

const mock = mockCrud("tasks", {
  prepare: (row, accountId) => withEmployee({ ...row, title: row.title.trim(), status: row.status ?? "Pending",
    progress: row.status === "Completed" ? 100 : Number(row.progress ?? 0),
    rating: row.rating == null || row.rating === "" ? null : Number(row.rating) }, accountId, "assignee"),
  matches: (row, params) => matchesFields(row, params, ["employeeId", "department", "priority", "status"]),
});

// BACKEND: list records.
// return fromApiList((await apiClient.get("/tasks", { params: toApiQuery(params, taskMapper) })).data, taskMapper);
export async function getAll(params = {}, accountId) {
  return mock.getAll(params, accountId);
}


// BACKEND: read one record.
// return fromApiSingle((await apiClient.get("/tasks" + "/" + encodeURIComponent(id))).data, taskMapper);
export async function getById(id, accountId) {
  return mock.getById(id, accountId);
}


// BACKEND: create a record.
// return fromApiSingle((await apiClient.post("/tasks", taskMapper.toApi(payload))).data, taskMapper);
export async function create(payload, accountId) {
  return mock.create(payload, accountId);
}


// BACKEND: update a record.
// return fromApiSingle((await apiClient.patch("/tasks" + "/" + encodeURIComponent(id), taskMapper.toApi(payload))).data, taskMapper);
export async function update(id, payload, accountId) {
  return mock.update(id, payload, accountId);
}


// BACKEND: delete a record.
// return (await apiClient.delete("/tasks" + "/" + encodeURIComponent(id))).data;
export async function remove(id, accountId) {
  return mock.remove(id, accountId);
}

