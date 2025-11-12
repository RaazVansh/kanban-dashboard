import React, { useEffect, useState } from "react";
import { KanbanTask } from "./KanbanBoard.types";
import { format } from "date-fns";
import { Button } from "./primitives/Button";
import { Modal } from "./primitives/Modal";

interface TaskModalProps {
  task?: KanbanTask | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: Partial<KanbanTask>) => void;
  onDelete: (taskId: string) => void;
}

/**
 * Task Modal for viewing & editing Kanban task details.
 */
export const TaskModal: React.FC<TaskModalProps> = ({
  task,
  isOpen,
  onClose,
  onSave,
  onDelete
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high" | "urgent">("medium");
  const [assignee, setAssignee] = useState<{ name: string; avatarUrl?: string } | undefined>(undefined);
  const [tags, setTags] = useState<string[]>([]);
  const [dueDate, setDueDate] = useState<string>("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description ?? "");
      setPriority(task.priority ?? "medium");
      setAssignee(task.assignee);
      setTags(task.tags ?? []);
      setDueDate(task.dueDate ? format(new Date(task.dueDate), "yyyy-MM-dd") : "");
    }
  }, [task]);

  const handleSave = () => {
    if (!task) return;
    onSave({
      id: task.id,
      title,
      description,
      priority,
      assignee,
      tags,
      dueDate
    });
    onClose();
  };

  const handleDelete = () => {
    if (task) onDelete(task.id);
    onClose();
  };

  if (!task) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabel="Edit Task Details">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        className="p-6 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl max-w-2xl w-full"
      >
        <h2 id="modal-title" className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Edit Task
        </h2>
        <p id="modal-description" className="text-sm text-gray-600 mb-6">
          Update task details below
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            {/* Title */}
            <div>
              <label htmlFor="task-title" className="block text-sm font-medium mb-1">
                Title
              </label>
              <input
                id="task-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
                title="Task title input"
                className="w-full border border-neutral-300 rounded-md p-2"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="task-desc" className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                id="task-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter task description"
                title="Task description field"
                className="w-full border border-neutral-300 rounded-md p-2 h-24"
              />
            </div>

            {/* Priority */}
            <div>
              <label htmlFor="task-priority" className="block text-sm font-medium mb-1">
                Priority
              </label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full border border-neutral-300 rounded-md p-2"
                title="Task priority selector"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Assignee */}
            <div>
              <label htmlFor="task-assignee" className="block text-sm font-medium mb-1">
                Assignee
              </label>
              <input
                id="task-assignee"
                type="text"
                value={typeof assignee === 'object' ? assignee.name : assignee}
                onChange={(e) => setAssignee(e.target.value ? { name: e.target.value } : undefined)}
                placeholder="Enter assignee name"
                title="Task assignee input"
                className="w-full border border-neutral-300 rounded-md p-2"
              />
            </div>

            {/* Tags */}
            <div>
              <label htmlFor="task-tags" className="block text-sm font-medium mb-1">
                Tags (comma-separated)
              </label>
              <input
                id="task-tags"
                type="text"
                value={tags.join(", ")}
                onChange={(e) =>
                  setTags(
                    e.target.value
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean)
                  )
                }
                placeholder="Enter tags separated by commas"
                title="Task tags input"
                className="w-full border border-neutral-300 rounded-md p-2"
              />
            </div>

            {/* Due Date */}
            <div>
              <label htmlFor="task-date" className="block text-sm font-medium mb-1">
                Due Date
              </label>
              <input
                id="task-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                title="Task due date selector"
                className="w-full border border-neutral-300 rounded-md p-2"
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-6">
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
