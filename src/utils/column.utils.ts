import { KanbanColumn } from "../components/KanbanBoard/KanbanBoard.types";

/**
 * Reorders columns when dragged or moved with keyboard
 */
export const reorderColumns = (
  columns: KanbanColumn[],
  startIndex: number,
  endIndex: number
): KanbanColumn[] => {
  const result = Array.from(columns);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

/**
 * Moves a task ID between two columns and returns updated arrays
 */
export const moveTaskBetweenColumns = (
  sourceColumn: KanbanColumn,
  destinationColumn: KanbanColumn,
  sourceIndex: number,
  destinationIndex: number
): { updatedSource: KanbanColumn; updatedDestination: KanbanColumn } => {
  const newSource = { ...sourceColumn, taskIds: [...sourceColumn.taskIds] };
  const newDest = { ...destinationColumn, taskIds: [...destinationColumn.taskIds] };
  const [moved] = newSource.taskIds.splice(sourceIndex, 1);
  newDest.taskIds.splice(destinationIndex, 0, moved);
  return { updatedSource: newSource, updatedDestination: newDest };
};

/**
 * Enforces Work-In-Progress (WIP) limits
 * Returns true if adding another task is allowed, false if the limit is reached.
 */
export const canAddTaskToColumn = (column: KanbanColumn): boolean => {
  if (typeof column.maxTasks !== "number") return true;
  return column.taskIds.length < column.maxTasks;
};

/**
 * Generates a unique column ID
 */
export const generateColumnId = (title: string): string => {
  return (
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") +
    "-" +
    Math.random().toString(36).substring(2, 7)
  );
};

/**
 * Updates a column’s task list after a task is deleted
 */
export const removeTaskFromColumn = (column: KanbanColumn, taskId: string): KanbanColumn => {
  return {
    ...column,
    taskIds: column.taskIds.filter(id => id !== taskId)
  };
};

/**
 * Finds a column by ID safely (returns undefined if not found)
 */
export const findColumnById = (
  columns: KanbanColumn[],
  id: string
): KanbanColumn | undefined => {
  return columns.find(col => col.id === id);
};
