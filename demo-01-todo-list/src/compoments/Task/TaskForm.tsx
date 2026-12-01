import { useActionState, useId } from 'react';
import type { TaskData } from '../../@types/task';
import z from 'zod';

const taskSchema: z.ZodType<TaskData> = z.object({
  name: z.string()
    .min(3),
  desc: z.union([
    z.literal('').transform(_val => null),
    z.string().min(5).max(500)
  ]).nullable(),
  priority: z.enum(['low', 'normal', 'urgent'])
});

type TaskFormState = {
  formData: FormData | null;
  error: {
    [field: string]: string[];
  } | null;
};

type TaskFormProps = {
  onTaskSubmit?: (taskData: TaskData) => void;
};
export default function TaskForm({ onTaskSubmit = () => {} }: TaskFormProps) {

  // ↓ L'action du formulaire
  const taskAction = async (_state: TaskFormState, formData: FormData): Promise<TaskFormState> => {
    // const data = Object.fromEntries(formData.entries()) as TaskData;

    // Validation du contenu du formulaire
    const { data, error, success } = await taskSchema.safeParseAsync(Object.fromEntries(formData.entries()));

    if (!success) {
      // Renvoie les données et les erreurs
      return {
        formData,
        error: z.flattenError(error).fieldErrors
      };
    }

    onTaskSubmit(data);
    return { formData: null, error: null };
  };
  // Le state liée au formulaire
  const [data, handleSubmit] = useActionState(taskAction, { formData: null, error: null });


  // ↓ Id pour l'accessibilité
  const inputId = useId();

  return (
    <form action={handleSubmit}>
      <div>
        <label htmlFor={inputId + "name"}>Nom : </label>
        <input id={inputId + "name"} name='name' type='text' />
        {data.error?.name && <span className='error'>{data.error.name}</span>}
      </div>
      <div>
        <label htmlFor={inputId + "desc"}>Description : </label>
        <input id={inputId + "desc"} name='desc' type='text' />
        {data.error?.desc && <span className='error'>{data.error.desc}</span>}
      </div>
      <div>
        <label htmlFor={inputId + "prio"}>Nom : </label>
        <select name='priority' id={inputId + "prio"}>
          <option value='low'>Basse</option>
          <option value='normal'>Normal</option>
          <option value='urgent'>Urgent</option>
        </select>
        {data.error?.priority && <span className='error'>{data.error.priority}</span>}
      </div>
      <div>
        <button type='submit'>Ajouter</button>
      </div>
    </form>
  );
}

