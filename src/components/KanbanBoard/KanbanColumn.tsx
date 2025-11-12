'use client';

import React from 'react';
import { useSortable, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Plus } from 'lucide-react';

import { KanbanCard } from './KanbanCard';
import { Button } from './primitives/Button';
import { cn } from '../../utils/classnames';
import type { KanbanColumn, KanbanTask, ColumnUpdate } from './KanbanBoard.types';

interface KanbanColumnProps {
  column: KanbanColumn;
  tasks: KanbanTask[];
  onAddTask?: (columnId: string) => void;
  onCardClick?: (task: KanbanTask) => void;
  onUpdateColumn?: (columnId: string, updates: ColumnUpdate) => void;
  onDeleteColumn?: (columnId: string) => void;
}

export const KanbanColumn = KanbanColumnComponent;

export function KanbanColumnComponent({
  column,
  tasks,
  onAddTask,
  onCardClick,
  onUpdateColumn,
  onDeleteColumn,
}: KanbanColumnProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: column.id, data: { type: 'Column', column } });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  const tasksIds = React.useMemo(() => tasks.map(task => task.id), [tasks]);

  const isWipLimitExceeded = column.maxTasks && tasks.length > column.maxTasks;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "w-80 h-full flex flex-col rounded-xl bg-card/40 border border-border/60 shadow-lg",
        isDragging && "opacity-50"
      )}
    >
      <div
        {...attributes}
        {...listeners}
        className="p-3 font-semibold border-b border-border/60 flex justify-between items-center cursor-grab active:cursor-grabbing"
      >
        <div className="flex items-center gap-2">
            <span>{column.title}</span>
            <span className={cn(
                "text-sm font-normal text-muted-foreground bg-background rounded-full px-2 py-0.5",
                isWipLimitExceeded && "text-destructive font-semibold ring-1 ring-destructive"
            )}>
                {tasks.length}
                {column.maxTasks ? ` / ${column.maxTasks}`: ''}
            </span>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto p-2 space-y-2">
        <SortableContext items={tasksIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <KanbanCard key={task.id} task={task} onClick={() => onCardClick?.(task)} />
          ))}
        </SortableContext>
        {tasks.length === 0 && (
            <div className="text-center text-sm text-muted-foreground py-10">
                Drag a task here or create a new one.
            </div>
        )}
      </div>

      {onAddTask && (
        <div className="p-2 border-t border-border/60">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground" onClick={() => onAddTask(column.id)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </div>
      )}
    </div>
  );
}
