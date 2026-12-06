// src/Components/common/EmptyState.jsx
import { Inbox } from "lucide-react";

export default function EmptyState({ title = "No matching records", description = "Try another search or clear your filters." }) {
  return <div className="hr-empty"><Inbox size={26} aria-hidden="true" /><strong>{title}</strong><p>{description}</p></div>;
}
