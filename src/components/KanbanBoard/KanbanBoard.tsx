import React, { useCallback } from 'react';

import { KanbanColumn as Column } from './KanbanColumn';
import { AddColumnForm } from './AddColumnForm';
import { useDragAndDrop } from '../../hooks/useDragAndDrop';
import { KanbanViewProps, KanbanTask, KanbanColumn } from './KanbanBoard.types';

export const KanbanBoard: React.FC<KanbanViewProps> = ({ columns, tasks, onTaskCreate, onTaskMove, onTaskUpdate, onTaskDelete, onColumnCreate, layout = 'vertical' }) => {
  const { state, handlePointerDown, handlePointerUp, setDragOver, handleCardKeyDown } = useDragAndDrop();

  const isDragging = state.draggingId !== null;

  const onAddTask = useCallback(
    (columnId: string) => {
      const id = `task-${Date.now()}`;
      const t: KanbanTask = {
        id,
        title: 'New Task',
        status: columnId,
        createdAt: new Date().toISOString(),
        priority: 'medium'
      };
      onTaskCreate(columnId, t);
    },
    [onTaskCreate]
  );

  const onDrop = useCallback(
    (draggedId: string | null, toColumnId: string | null, index: number | null) => {
      if (!draggedId || !toColumnId || index == null) return;
      // find source column
      const sourceColumn = columns.find((c) => c.taskIds.includes(draggedId))?.id;
      if (!sourceColumn) return;
      onTaskMove(draggedId, sourceColumn, toColumnId, index);
    },
    [columns, onTaskMove]
  );

  const isHorizontal = layout === 'horizontal';

  return (
    <div className={`w-full ${isHorizontal ? 'overflow-x-auto' : 'overflow-y-auto'} bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-screen`}>
      <div className={`${isHorizontal ? 'flex gap-6 px-6 py-8 snap-x snap-mandatory' : 'flex flex-col gap-6 px-6 py-8'}`} style={isHorizontal ? { minWidth: '1200px' } : {}}>
        {columns.map((col) => (
          <div
            key={col.id}
            className={`snap-start transform transition-transform duration-200 hover:scale-[1.02] ${isHorizontal ? '' : 'w-full'}`}
            onPointerMove={(e) => {
              // simple heuristic: compute index inside column by calculating Y relative to column top
              const el = e.currentTarget as HTMLElement;
              const rect = el.getBoundingClientRect();
              const y = e.clientY - rect.top;
              const cardHeight = 96; // average
              const idx = Math.max(0, Math.floor(y / cardHeight));
              setDragOver(col.id, idx);
            }}
            onPointerUp={(e) => handlePointerUp(e as any, onDrop)}
          >
            <Column
              column={col}
              tasks={col.taskIds.map(id => tasks[id]).filter(Boolean)}
              onAddTask={onAddTask}
              onCardClick={(task) => onTaskUpdate(task.id, {})}
            />
          </div>
        ))}
        {onColumnCreate && (
          <div className="snap-start">
            <AddColumnForm onAddColumn={onColumnCreate} />
          </div>
        )}
      </div>
      <div className="text-center py-4 text-sm text-gray-500">
        Kanban Board - Drag and drop tasks between columns
      </div>
    </div>
  );
};
