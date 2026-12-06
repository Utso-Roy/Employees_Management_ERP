// src/services/loadAllRecords.js
// Keep browser-side filters and CSV exports complete even when the data source paginates.
export default async function loadAllRecords(getAll, params = {}, accountId) {
  const limit = 100;
  const first = await getAll({ ...params, page: 1, limit }, accountId);
  const pageCount = Math.ceil(first.meta.total / first.meta.limit);
  const rest = await Promise.all(Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) =>
    getAll({ ...params, page: index + 2, limit: first.meta.limit }, accountId)));
  return [...first.data, ...rest.flatMap(({ data }) => data)];
}
