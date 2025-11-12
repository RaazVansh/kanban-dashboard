export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface KanbanTask {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  priority: Priority;
  assignee?: string;
  createdAt: string;     // Added required createdAt field
  status: string;        // Added required status field
  tags?: string[];      // Added optional tags field
}