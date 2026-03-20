const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; icon: string }
> = {
  DRAFT: { label: "Draft", color: "bg-gray-100 text-gray-700", icon: "📝" },
  SCHEDULED: { label: "Scheduled", color: "bg-blue-100 text-blue-700", icon: "📅" },
  PUBLISHING: { label: "Publishing", color: "bg-yellow-100 text-yellow-700", icon: "⏳" },
  PUBLISHED: { label: "Published", color: "bg-green-100 text-green-700", icon: "✅" },
  FAILED: { label: "Failed", color: "bg-red-100 text-red-700", icon: "❌" },
  CANCELLED: { label: "Cancelled", color: "bg-gray-100 text-gray-500", icon: "🚫" },
};

export function PostStatusBadge({ status }: { status: string }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.DRAFT;

  return (
    <span
      className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${config.color}`}
    >
      {config.icon} {config.label}
    </span>
  );
}
