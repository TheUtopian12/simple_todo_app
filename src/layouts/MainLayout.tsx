import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="bg-[#3b4154]">
      <header>
        <nav>
          <h1>Navegacion Agregar despues </h1>
        </nav>
      </header>

      <main className="h-dvh">
        {/* Aquí se van a renderizar las rutas hijas */}
        <Outlet />
      </main>

      <footer>
        <p>© 2025 - A Simple ToDo App by Utopian</p>
      </footer>
    </div>
  );
}

export default MainLayout;
