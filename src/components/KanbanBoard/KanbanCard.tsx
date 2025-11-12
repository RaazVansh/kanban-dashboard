'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { format } from 'date-fns';
import { GripVertical, MessageSquare, Paperclip, CalendarIcon } from 'lucide-react';

import { getInitials, getPriorityStyling, isOverdue } from '../../utils/task.utils';
import { cn } from '../../utils/classnames';
import { Badge } from './primitives/Badge';
import { Avatar, AvatarImage, AvatarFallback } from './primitives/Avatar';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './primitives/Tooltip';
import type { KanbanTask } from './KanbanBoard.types';

interface KanbanCardProps {
  task: KanbanTask;
  isDragging?: boolean;
  onClick?: () => void;
}

export const KanbanCard = React.memo(function KanbanCard({ task, isDragging: isOverlay, onClick }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  const priorityStyles = getPriorityStyling(task.priority);
  const overdue = isOverdue(task.dueDate);

  const cardContent = (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "bg-card border-l-4 p-3 shadow-sm rounded-lg cursor-grab active:cursor-grabbing transition-shadow focus-visible:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ring-offset-background",
        isDragging || isOverlay ? "shadow-xl ring-2 ring-primary" : "hover:shadow-md",
        priorityStyles.border
      )}
      role="button"
      tabIndex={0}
      aria-label={`${task.title}. Status: ${task.status}. Priority: ${task.priority}. Press space to grab.`}
      aria-grabbed={isDragging ? 'true' : 'false'}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick?.();
        }
      }}
    >
      <div className="flex items-start justify-between mb-2 gap-2">
        <h4 className="font-medium text-sm text-card-foreground line-clamp-2 leading-snug break-words">
          {task.title}
        </h4>
        <div {...attributes} {...listeners} className="flex-shrink-0 text-muted-foreground hover:text-foreground cursor-grab p-1 -mr-1 -mt-1">
             <GripVertical className="h-5 w-5" />
        </div>
      </div>

      {task.description && (
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex flex-wrap gap-1 mb-3">
        {task.tags?.slice(0, 3).map(tag => (
          <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          {task.assignee && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Avatar className="w-6 h-6">
                    <AvatarImage src={task.assignee.avatarUrl} alt={task.assignee.name} />
                    <AvatarFallback>{getInitials(task.assignee.name)}</AvatarFallback>
                  </Avatar>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{task.assignee.name}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}

           <div className="flex items-center gap-1">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>3</span>
            </div>
            <div className="flex items-center gap-1">
                <Paperclip className="h-3.5 w-3.5" />
                <span>2</span>
            </div>
        </div>

        {task.dueDate && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <div className={cn("flex items-center gap-1.5", overdue ? 'text-destructive font-medium' : '')}>
                  <CalendarIcon className="h-3.5 w-3.5" />
                  <span>{format(new Date(task.dueDate!), 'MMM d')}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Due: {format(new Date(task.dueDate!), 'PPP')}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
  );

  if (isOverlay) return cardContent;

  return (
    <div ref={setNodeRef} style={style}>
      {cardContent}
    </div>
  );

});
