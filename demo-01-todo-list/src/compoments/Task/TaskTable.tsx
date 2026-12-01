import type { Task } from '../../@types/task';

type TaskTableProps = {
  tasks: Task[],
  onCompleted: (id: string) => void;
  onDeleted: (id: string) => void;
};
export default function TaskTable({ tasks, onCompleted, onDeleted }: TaskTableProps) {

  return (
    <table>
      <TaskTableHeader />
      <tbody>
        {tasks.map(task => (
          <TaskTableRow key={task.id} {...task} onTaskDeleted={onDeleted} onTaskCompleted={onCompleted} />
        ))}
      </tbody>
    </table>
  );
}

// Exemple de composant en fonction fléché
const TaskTableHeader = () => (
  <thead>
    <tr>
      <th>Nom</th>
      <th>Description</th>
      <th>Priorité</th>
      <th>Complété</th>
      <th></th>
    </tr>
  </thead>
);

type TaskTableRowProps = Task & {
  onTaskCompleted: (id: string) => void;
  onTaskDeleted: (id: string) => void;
};
function TaskTableRow({ id, name, desc, isComplete, priority, onTaskCompleted, onTaskDeleted }: TaskTableRowProps) {

  // ↓ Mémorisation de fonction "à la main" : Optimisation (Réalisé automatiquement par le React Compiler)
  // const deltMemo = useCallback(() => onTaskDeleted(id), [id]);

  return (
    <tr>
      <td>{name}</td>
      <td>{desc ?? 'N/A'}</td>
      <td>{priority}</td>
      <td>{isComplete ? '✔️' : '✖️'}</td>
      <td>
        <button disabled={isComplete} onClick={() => onTaskCompleted(id)}>Terminer</button>
        <button onClick={() => onTaskDeleted(id)}>Supprimer</button>
      </td>
    </tr>
  );
}