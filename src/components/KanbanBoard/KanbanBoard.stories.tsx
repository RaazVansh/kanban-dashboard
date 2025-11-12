import { Meta, StoryObj } from '@storybook/react-vite';
import { KanbanBoard } from './KanbanBoard';
import { useKanbanBoard } from '../../hooks/useKanbanBoard';
import { KanbanTask } from './KanbanBoard.types';
// If KanbanColumn type is needed, define it locally or import the correct type name from the module.
type KanbanColumn = {
  id: string;
  title: string;
  color: string;
  taskIds: string[];
  maxTasks?: number;
};

const sampleColumns: KanbanColumn[] = [
  { id: 'todo', title: 'To Do', color: '#6b7280', taskIds: ['task-1', 'task-2'], maxTasks: 10 },
  { id: 'in-progress', title: 'In Progress', color: '#3b82f6', taskIds: ['task-3'], maxTasks: 5 },
  { id: 'review', title: 'Review', color: '#f59e0b', taskIds: [], maxTasks: 3 },
  { id: 'done', title: 'Done', color: '#10b981', taskIds: ['task-4', 'task-5'] }
];

const sampleTasks: Record<string, KanbanTask> = {
  'task-1': {
    id: 'task-1',
    title: 'Implement drag and drop',
    description: 'Add D&D functionality to kanban cards',
    priority: 'high',
    assignee: { name: 'John Doe' },
    createdAt: new Date(2024, 0, 10).toISOString(),
    dueDate: new Date(2024, 0, 20).toISOString(),
    status: 'todo'
  },
  'task-2': {
    id: 'task-2',
    title: 'Design task modal',
    description: 'Create modal for editing task details',
    priority: 'medium',
    assignee: { name: 'Jane Smith' },
    tags: ['design', 'ui'],
    dueDate: new Date(2024, 0, 18).toISOString(),
    createdAt: new Date(2024, 0, 11).toISOString(),
    status: 'todo'
  },
  'task-3': {
    id: 'task-3',
    title: 'Setup TypeScript',
    description: 'Configure TypeScript in the project',
    priority: 'urgent',
    assignee: { name: 'John Doe' },
    tags: ['setup', 'typescript'],
    createdAt: new Date(2024, 0, 9).toISOString(),
    status: 'in-progress'
  },
  'task-4': {
    id: 'task-4',
    title: 'Create project structure',
    description: 'Setup folder structure and initial files',
    priority: 'low',
    assignee: { name: 'Jane Smith' },
    tags: ['setup'],
    createdAt: new Date(2024, 0, 8).toISOString(),
    dueDate: new Date(2024, 0, 9).toISOString(),
    status: 'done'
  },
  'task-5': {
    id: 'task-5',
    title: 'Install dependencies',
    description: 'Install all required npm packages',
    priority: 'low',
    assignee: { name: 'John Doe' },
    tags: ['setup'],
    createdAt: new Date(2024, 0, 8).toISOString(),
    status: 'done'
  }
};

const meta: Meta<typeof KanbanBoard> = {
  title: 'Components/KanbanBoard',
  component: KanbanBoard,
};

export default meta;

type Story = StoryObj<typeof KanbanBoard>;

export const Default: Story = {
  render: () => {
    const { columns, tasks, onTaskCreate, onTaskMove, onTaskUpdate, onTaskDelete } = useKanbanBoard(sampleColumns, sampleTasks);
    return (
      <div className="p-6 bg-neutral-100 h-screen">
        <KanbanBoard columns={columns} tasks={tasks} onTaskCreate={onTaskCreate} onTaskMove={onTaskMove} onTaskUpdate={onTaskUpdate} onTaskDelete={onTaskDelete} />
      </div>
    );
  }
};

export const Empty: Story = {
  render: () => {
    const emptyCols = sampleColumns.map((c) => ({ ...c, taskIds: [] }));
    const { columns, tasks, onTaskCreate, onTaskMove, onTaskUpdate, onTaskDelete } = useKanbanBoard(emptyCols, {});
    return (
      <div className="p-6 bg-neutral-100 h-screen">
        <KanbanBoard columns={columns} tasks={tasks} onTaskCreate={onTaskCreate} onTaskMove={onTaskMove} onTaskUpdate={onTaskUpdate} onTaskDelete={onTaskDelete} />
      </div>
    );
  }
};

export const LargeDataset: Story = {
  render: () => {
    // build 30 tasks distributed
    const bigTasks: Record<string, KanbanTask> = {};
    const bigCols = sampleColumns.map((c) => ({ ...c, taskIds: [] as string[] }));
    for (let i = 0; i < 30; i++) {
      const id = `task-${100 + i}`;
      const col = bigCols[i % bigCols.length];
      col.taskIds.push(id);
      bigTasks[id] = {
        id,
        title: `Task ${i + 1}`,
        description: `Description for ${i + 1}`,
        status: col.id,
        priority: i % 4 === 0 ? 'urgent' : i % 3 === 0 ? 'high' : 'medium',
        createdAt: new Date().toISOString()
      };
    }

    const { columns, tasks, onTaskCreate, onTaskMove, onTaskUpdate, onTaskDelete } = useKanbanBoard(bigCols, bigTasks);
    return (
      <div className="p-6 bg-neutral-100 h-screen">
        <KanbanBoard columns={columns} tasks={tasks} onTaskCreate={onTaskCreate} onTaskMove={onTaskMove} onTaskUpdate={onTaskUpdate} onTaskDelete={onTaskDelete} />
      </div>
    );
  }
};

export const MobileView: Story = {
  parameters: { viewport: { defaultViewport: 'iphone12' } },
  render: () => {
    const { columns, tasks, onTaskCreate, onTaskMove, onTaskUpdate, onTaskDelete } = useKanbanBoard(sampleColumns, sampleTasks);
    return (
      <div className="p-4 bg-neutral-100 h-screen">
        <KanbanBoard columns={columns} tasks={tasks} onTaskCreate={onTaskCreate} onTaskMove={onTaskMove} onTaskUpdate={onTaskUpdate} onTaskDelete={onTaskDelete} />
      </div>
    );
  }
};
