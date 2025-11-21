import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";

interface Todo {
  id: string;
  name: string;
  description: string;
  isCompleted: boolean;
}

export default function Home() {
  const [newTodo, setNewTodo] = useState({
    name: "",
    description: "",
  });
  const [todoList, setTodoList] = useState<Todo[]>([]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    console.log(newTodo);
    if (newTodo.name === "") {
      alert("El nombre no debe estar vacio");
      return;
    }
    await addDoc(collection(db, "TodoList"), {
      name: newTodo.name,
      description: newTodo.description,

      isCompleted: false,
    });

    setNewTodo({
      name: "",
      description: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTodo({
      ...newTodo,
      [e.target.name]: e.target.value,
    });
  };

  const updateStatus = async (id: string, currentStatus: boolean) => {
    console.log(currentStatus);
    await updateDoc(doc(db, "TodoList", id), {
      isCompleted: !currentStatus,
    });

    // Opcional: actualizar el estado local para evitar recargar la página
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !currentStatus } : todo
      )
    );
  };

  useEffect(() => {
    const getTodos = async () => {
      const querySnapshot = await getDocs(collection(db, "TodoList"));
      const todos = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Todo[];

      setTodoList(todos);
    };

    getTodos();
  }, [todoList]);

  return (
    <div className="bg-amber-100 h-dvh p-10">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3">
        <input
          type="text"
          name="name"
          value={newTodo.name}
          onChange={handleChange}
          placeholder="Nombre"
        />
        <input
          type="text"
          name="description"
          value={newTodo.description}
          onChange={handleChange}
          placeholder="Descripcion"
        />

        <button type="submit" className="border-2 w-52">
          Agregar
        </button>
      </form>

      <div>
        {todoList?.map((todo) => (
          <div key={todo.id}>
            <p>{todo.name}</p>
            <p>{todo.isCompleted ? "Completo" : "Incompleto"}</p>

            <button onClick={() => updateStatus(todo.id, todo.isCompleted)}>
              Cambiar estado
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
