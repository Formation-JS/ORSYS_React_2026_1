import type { Task, TaskData } from '../../@types/task';
import { useState } from 'react';
import TaskForm from '../../compoments/Task/TaskForm';
import TaskTable from '../../compoments/Task/TaskTable';
import { nanoid } from 'nanoid';


export default function TodoApp() {

  const [tasks, setTasks] = useState<Task[]>([]);

  const handleAddedTask = (data: TaskData) => {
    const task: Task = {
      ...data,
      id: nanoid(),
      isComplete: false
    };
    setTasks(tasks => [...tasks, task]);
  };

  const handleCompletedTask = (id: string) => {
    setTasks(tasks => tasks.map(task => task.id !== id ? task : { ...task, isComplete: true }));
  };

  const handleDeletedTask = (id: string) => {
    setTasks(tasks => tasks.filter(task => task.id !== id));
  };

  return (
    <>
      <TaskForm onTaskSubmit={handleAddedTask} />
      <hr />
      <TaskTable tasks={tasks} onCompleted={handleCompletedTask} onDeleted={handleDeletedTask} />
    </>
  );
}