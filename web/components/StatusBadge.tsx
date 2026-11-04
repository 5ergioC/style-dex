export function StatusBadge({ status, labels }: { status: "draft" | "verified"; labels: { draft: string; verified: string } }) {
  return <span className={`badge badge-${status}`}>{status === "draft" ? labels.draft : labels.verified}</span>;
}
