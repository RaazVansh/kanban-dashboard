import React from "react";
import ReactDOM from "react-dom/client";
import { KanbanBoard } from "./components/KanbanBoard/KanbanBoard";
import "./styles/globals.css";

const root = ReactDOM.createRoot(document.getElementById("root")!);

const sampleColumns = [
  { id: "todo", title: "To Do", color: "#3b82f6", taskIds: ["1", "2"] },
  { id: "in-progress", title: "In Progress", color: "#f59e0b", taskIds: ["3"] },
  { id: "review", title: "Review", color: "#8b5cf6", taskIds: [] },
  { id: "done", title: "Done", color: "#10b981", taskIds: [] },
];

const sampleTasks = {
  "1": {
    id: "1",
    title: "Design new landing page",
    description: "Create a modern, responsive landing page with hero section and call-to-action",
    status: "todo",
    priority: "high" as const,
    assignee: "Alice Johnson",
    tags: ["design", "frontend"],
    createdAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  "2": {
    id: "2",
    title: "Implement user authentication",
    description: "Add login/signup functionality with JWT tokens",
    status: "todo",
    priority: "urgent" as const,
    assignee: "Bob Smith",
    tags: ["backend", "security"],
    createdAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  "3": {
    id: "3",
    title: "Write API documentation",
    description: "Document all REST endpoints with examples",
    status: "in-progress",
    priority: "medium" as const,
    assignee: "Charlie Brown",
    tags: ["documentation", "api"],
    createdAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
  }
};

root.render(
  <React.StrictMode>
    <div className="p-4">
      <KanbanBoard
        columns={sampleColumns}
        tasks={sampleTasks}
        onTaskCreate={() => {}}
        onTaskMove={() => {}}
        onTaskUpdate={() => {}}
        onTaskDelete={() => {}}
      />
    </div>
  </React.StrictMode>
);
