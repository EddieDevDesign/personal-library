import { Bookmark, BookOpen, CircleCheck } from "lucide-react";

const statusConfig = {
  "Not Started": {
    className: "status-not-started",
    Icon: Bookmark,
  },
  Reading: {
    className: "status-reading",
    Icon: BookOpen,
  },
  Completed: {
    className: "status-completed",
    Icon: CircleCheck,
  },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig["Not Started"];

  const { className, Icon } = config;

  return (
    <span className={`status-badge ${className}`}>
      <Icon size={14} aria-hidden="true" />
      {status}
    </span>
  );
}
