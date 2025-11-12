export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface KanbanTask {
  id: string;
  title: string;
  description?: string;
  status: string; // column id
  priority?: Priority;
  assignee?: {
    name: string;
    avatarUrl?: string;
  };
  tags?: string[];
  createdAt: string; // ISO string for easier serialization
  dueDate?: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  color?: string;
  taskIds: string[];
  maxTasks?: number;
}

export interface KanbanViewProps {
  columns: KanbanColumn[];
  tasks: Record<string, KanbanTask>;
  onTaskMove: (taskId: string, fromColumn: string, toColumn: string, newIndex: number) => void;
  onTaskCreate: (columnId: string, task: KanbanTask) => void;
  onTaskUpdate: (taskId: string, updates: Partial<KanbanTask>) => void;
  onTaskDelete: (taskId: string) => void;
  onColumnCreate?: (title: string) => void;
  layout?: 'vertical' | 'horizontal';
}
