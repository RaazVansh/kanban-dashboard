import { format, isBefore } from "date-fns";
import { KanbanTask, Priority } from "../components/KanbanBoard/KanbanBoard.types";

/**
 * Checks if a given due date is in the past.
 */
export const isOverdue = (dueDate?: string): boolean => {
  if (!dueDate) return false;
  return isBefore(new Date(dueDate), new Date());
};

/**
 * Formats a date to readable form (e.g., "Nov 9, 2025").
 */
export const formatDate = (d?: string): string => {
  if (!d) return "";
  return format(new Date(d), "MMM d, yyyy");
};

/**
 * Returns up to 2 initials from a user's name.
 */
export const getInitials = (name?: string): string => {
  if (!name) return "?";
  return name
    .split(" ")
    .map((n) => n[0] ?? "")
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Returns styling object for priority levels.
 */
export const getPriorityStyling = (priority?: Priority) => {
  const styles = {
    low: { border: "border-l-blue-400", bg: "bg-blue-50", text: "text-blue-700" },
    medium: { border: "border-l-yellow-400", bg: "bg-yellow-50", text: "text-yellow-700" },
    high: { border: "border-l-orange-400", bg: "bg-orange-50", text: "text-orange-700" },
    urgent: { border: "border-l-red-500", bg: "bg-red-50", text: "text-red-700" },
  };

  return styles[priority || 'medium'];
};

/**
 * Tailwind color classes for each priority level.
 */
export const priorityColors: Record<Priority, string> = {
  low: "border-l-4 border-blue-400",
  medium: "border-l-4 border-yellow-400",
  high: "border-l-4 border-orange-400",
  urgent: "border-l-4 border-red-500",
};
