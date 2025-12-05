import { useEffect, useState } from "react";

import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";
interface Todo {
  id: string;
  name: string;
  description: string;
  isCompleted: boolean;
}
export default function useTodo() {
  const [newTodo, setNewTodo] = useState({
    name: "",
    description: "",
  });
  const [todoList, setTodoList] = useState<Todo[]>([]);

  const getTodos = async () => {
    const querySnapshot = await getDocs(collection(db, "TodoList"));
    const todos = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Todo[];

    setTodoList(todos);
  };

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

  return {
    newTodo,
    todoList,
    getTodos,
    handleSubmit,
    handleChange,
    updateStatus,
  };
}
