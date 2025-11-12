import { useState, useCallback } from "react";
import { KanbanColumn, KanbanTask } from "../components/KanbanBoard/KanbanBoard.types";

export const useKanbanBoard = (initialColumns: KanbanColumn[], initialTasks: Record<string, KanbanTask>) => {
  const [columns, setColumns] = useState(initialColumns);
  const [tasks, setTasks] = useState(initialTasks);

  const onTaskCreate = useCallback((columnId: string, task: KanbanTask) => {
    setTasks(prev => ({ ...prev, [task.id]: task }));
    setColumns(cols => cols.map(c => c.id === columnId ? { ...c, taskIds: [...c.taskIds, task.id] } : c));
  }, []);

  const onTaskUpdate = useCallback((taskId: string, updates: Partial<KanbanTask>) => {
    setTasks(prev => ({ ...prev, [taskId]: { ...prev[taskId], ...updates } }));
  }, []);

  const onTaskDelete = useCallback((taskId: string) => {
    setTasks(prev => {
      const copy = { ...prev };
      delete copy[taskId];
      return copy;
    });
    setColumns(cols => cols.map(c => ({ ...c, taskIds: c.taskIds.filter((id: string) => id !== taskId) })));
  }, []);

  const onTaskMove = useCallback((taskId: string, fromColumn: string, toColumn: string, newIndex: number) => {
    setColumns(cols => {
      const updated = cols.map(c => ({ ...c }));
      const source = updated.find(c => c.id === fromColumn);
      const dest = updated.find(c => c.id === toColumn);
      if (!source || !dest) return cols;
      source.taskIds = source.taskIds.filter(id => id !== taskId);
      dest.taskIds.splice(newIndex, 0, taskId);
      return updated;
    });
    setTasks(prev => ({ ...prev, [taskId]: { ...prev[taskId], status: toColumn } }));
  }, []);

  return { columns, tasks, onTaskCreate, onTaskUpdate, onTaskDelete, onTaskMove };
};
