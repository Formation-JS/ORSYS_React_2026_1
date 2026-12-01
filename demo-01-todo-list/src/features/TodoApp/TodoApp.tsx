import type { Task, TaskData } from '../../@types/task';
import TaskForm from '../../compoments/Task/TaskForm';
import TaskTable from '../../compoments/Task/TaskTable';
import { nanoid } from 'nanoid';
import { useCollection } from '../../hooks/collection.hook';


export default function TodoApp() {

  const [tasks, taskAction] = useCollection<Task>();

  const handleAddedTask = (data: TaskData) => {
    const task: Task = {
      ...data,
      id: nanoid(),
      isComplete: false
    };
    taskAction.add(task);
  };

  const handleCompletedTask = (id: string) => {
    taskAction.update(id, { isComplete: true });
  };

  const handleDeletedTask = (id: string) => {
    taskAction.remove(id);
  };

  return (
    <>
      <TaskForm onTaskSubmit={handleAddedTask} />
      <hr />
      <TaskTable tasks={tasks} onCompleted={handleCompletedTask} onDeleted={handleDeletedTask} />
    </>
  );
}