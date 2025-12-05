import { createContext, useContext, useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  deleteDoc,
} from "firebase/firestore";

interface Todo {
  id: string;
  name: string;
  description: string;
  isCompleted: boolean;
}

interface TodoContextType {
  todoList: Todo[];
  newTodo: { name: string; description: string };
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: any) => void;
  updateStatus: (id: string, current: boolean) => void;
  deleteTodo: (id: string) => void;
}

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState({
    name: "",
    description: "",
  });

  // 🔹 CARGA INICIAL
  const getTodos = async () => {
    const snap = await getDocs(collection(db, "TodoList"));
    const todos = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as Todo[];

    setTodoList(todos);
  };

  useEffect(() => {
    getTodos();
  }, []);

  // 🔹 AGREGAR TODO
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (newTodo.name === "") return alert("El nombre no debe estar vacío");

    const docRef = await addDoc(collection(db, "TodoList"), {
      name: newTodo.name,
      description: newTodo.description,
      isCompleted: false,
    });

    // 👉 ACTUALIZAR EN PANTALLA SIN RECARGAR
    setTodoList((prev) => [
      ...prev,
      {
        id: docRef.id,
        name: newTodo.name,
        description: newTodo.description,
        isCompleted: false,
      },
    ]);

    setNewTodo({ name: "", description: "" });
    alert("Tarea agregada");
  };

  // 🔹 INPUTS
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTodo({
      ...newTodo,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 ACTUALIZAR STATUS
  const updateStatus = async (id: string, current: boolean) => {
    await updateDoc(doc(db, "TodoList", id), {
      isCompleted: !current,
    });

    setTodoList((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isCompleted: !current } : t))
    );
  };

  const deleteTodo = async (id: string) => {
    await deleteDoc(doc(db, "TodoList", id));
    //Se filtran los que son diferentes al eliminado
    setTodoList((prev) => prev.filter((t) => t.id !== id));
    alert("Tarea eliminada");
  };
  return (
    <TodoContext.Provider
      value={{
        todoList,
        newTodo,
        handleSubmit,
        handleChange,
        updateStatus,
        deleteTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export const useTodoContext = () => useContext(TodoContext)!;
