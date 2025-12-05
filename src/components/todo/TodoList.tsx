import { useEffect } from "react";
import useTodo from "../../hook/useTodo";
import TodoCard from "./TodoCard";
import { useTodoContext } from "../../TodoContext";

export default function TodoList() {
  const { getTodos, updateStatus } = useTodo();
  const { todoList } = useTodoContext();

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      {todoList?.map((todo) => (
        <TodoCard key={todo.id} todo={todo} updateStatus={updateStatus} />
      ))}
    </div>
  );
}
