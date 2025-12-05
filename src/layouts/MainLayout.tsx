import { Outlet } from "react-router-dom";
import NavApp from "../components/ui/NavApp";
import { TodoProvider } from "../TodoContext";

function MainLayout() {
  return (
    <TodoProvider>
      <div className="bg-[#3b4154] ">
        <header>
          <NavApp />
        </header>

        <main className="h-svh mt-24">
          <Outlet />
        </main>

        <footer>
          <p className="text-center font-bold text-white p-10">
            © 2025 - A Simple ToDo App by Utopian
          </p>
        </footer>
      </div>
    </TodoProvider>
  );
}

export default MainLayout;
