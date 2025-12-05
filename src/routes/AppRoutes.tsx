import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";
import BentoGrid from "../pages/BentoGrid";
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
        </Route>
        <Route path={"/bento"} element={<BentoGrid />} />
      </Routes>
    </BrowserRouter>
  );
}
