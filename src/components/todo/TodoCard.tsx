import { useTodoContext } from "../../TodoContext";

interface TodoProps {
  todo: {
    id: string;
    name: string;
    description: string;
    isCompleted: boolean;
  };
  updateStatus: (id: string, status: boolean) => void;
}

export default function TodoCard({ todo }: TodoProps) {
  const { updateStatus, deleteTodo } = useTodoContext();
  return (
    <div key={todo.id} className="w-92 border-2 bg-white mt-5 rounded-3xl p-10">
      <p className="pb-1 font-bold text-xl">{todo.name}</p>

      <p className="pb-5 font-normal ">{todo.description}</p>
      <div className="">
        {todo.isCompleted ? (
          <div className="bg-green-400 w-28  text-center rounded-lg mb-2 text-white">
            Done
          </div>
        ) : (
          <div className="bg-red-400 w-28 text-center rounded-lg mb-2 text-white">
            Incomplete
          </div>
        )}
      </div>
      <div className="flex gap-2 w-full justify-around">
        <button
          onClick={() => updateStatus(todo.id, todo.isCompleted)}
          className="rounded-xl bg-orange-500 py-2 px-4 border text-white mt-5 hover:bg-orange-800 cursor-pointer active:bg-orange-200"
        >
          Cambiar estado
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="rounded-xl bg-red-500 py-2 px-4 border text-white mt-5 hover:bg-red-800 cursor-pointer active:bg-red-200"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
