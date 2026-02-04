import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LearnHome from "./pages/Learn/LearnHome";
import BasicTheoryPage from "./pages/Learn/BasicTheoryPage";
import NotationPage from "./pages/Learn/NotationPage";
import ScalesPage from "./pages/Learn/ScalesPage";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/learn" />} />
        <Route path="/learn" element={<LearnHome />} />
        <Route path="/learn/theory" element={<BasicTheoryPage />} />
        <Route path="/learn/notation" element={<NotationPage />} />
        <Route path="/learn/scales" element={<ScalesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
