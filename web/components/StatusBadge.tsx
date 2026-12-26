/** Marks a draft entry. A verified entry is the normal case, so it carries no badge. */
export function StatusBadge({ status, label }: { status: "draft" | "verified"; label: string }) {
  return status === "draft" ? <span className="badge">{label}</span> : null;
}
