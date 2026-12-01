export type Task = {
  id: string;
  name: string;
  desc: string | null;
  isComplete: boolean;
  priority: 'low' | 'normal' | 'urgent';
};

export type TaskData = Omit<Task, 'id' | 'isComplete'>;