// src/Utils/calendar.js
export default function dayKey(date = new Date()) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, "0")).join("-");
}

export function offsetDay(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return dayKey(date);
}

export function inclusiveDays(from, to) {
  return 1 + Math.round((Date.parse(to) - Date.parse(from)) / 86400000);
}
