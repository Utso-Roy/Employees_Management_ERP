// src/components/common/recordOptions.js
export default function optionsFor(values) {
  return values.map((value) => ({ value, label: value }));
}

export function employeeOptions(employees) {
  return employees.filter(({ status }) => status !== "Inactive").map(({ id, name }) => ({ value: id, label: name }));
}
