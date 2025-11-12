'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from './primitives/Button';
import { Input } from './primitives/Input';
import { cn } from '../../utils/classnames';

interface AddColumnFormProps {
  onAddColumn: (title: string) => void;
}

export function AddColumnForm({ onAddColumn }: AddColumnFormProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddColumn(title.trim());
      setTitle('');
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <form onSubmit={handleSubmit} className="p-2 space-y-2 bg-card/40 rounded-lg w-72 flex-shrink-0">
        <Input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter column title..."
          className="bg-card"
        />
        <div className="flex items-center gap-2">
          <Button type="submit" size="sm">Add Column</Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => setIsEditing(false)}>Cancel</Button>
        </div>
      </form>
    );
  }

  return (
    <Button
      variant="ghost"
      onClick={() => setIsEditing(true)}
      className="w-72 flex-shrink-0 flex justify-start bg-primary/10 hover:bg-primary/20 text-primary-foreground/80 hover:text-primary-foreground"
    >
      <Plus className="mr-2 h-4 w-4" />
      Add new column
    </Button>
  );
}
