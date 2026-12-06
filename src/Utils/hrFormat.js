// src/Utils/hrFormat.js
export const formatJoinDate = new Intl.DateTimeFormat(undefined, {
  year: "numeric", month: "short", day: "numeric",
}).format;

export const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format;

export const emptyAttendance = { present: 0, absent: 0, leaveTaken: 0, leaveRemaining: 0 };
