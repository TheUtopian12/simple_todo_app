import { useTodoContext } from "../../TodoContext";

export default function FormTodo() {
  const { handleSubmit, handleChange, newTodo } = useTodoContext();

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 p-5">
      <input
        type="text"
        name="name"
        value={newTodo.name}
        onChange={handleChange}
        placeholder="Nombre"
        className="text-xl w-full m-2"
      />
      <input
        type="text"
        name="description"
        value={newTodo.description}
        onChange={handleChange}
        placeholder="Descripcion"
        className="text-xl w-full m-2"
      />
      <div
        className="flex justify-center pt-5 
      "
      >
        <button
          type="submit"
          className="rounded-xl bg-green-500 p-2 border text-white mt-5 hover:bg-green-800 cursor-pointer active:bg-green-200 w-52"
        >
          Agregar
        </button>
      </div>
    </form>
  );
}
