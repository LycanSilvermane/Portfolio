import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { GameProvider } from "./context/GameContext";
import PrivateRoute from "./utils/PrivateRoute";

// Importación de Páginas
import LoginPage from "./pages/LoginPage";
import Arena from "./pages/Arena";
import BossBattle from "./pages/BossBattle";
import TeacherDashboard from "./pages/TeacherDashboard";

function App() {
  return (
    <AuthProvider>
      {/* GameProvider envuelve solo las rutas de juego y dashboard */}
      <GameProvider>
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/login" element={<LoginPage />} />

          {/* Rutas Protegidas para Estudiantes */}
          <Route
            path="/arena"
            element={
              <PrivateRoute allowedRoles={["STUDENT"]}>
                <Arena />
              </PrivateRoute>
            }
          />
          <Route
            path="/boss/:id"
            element={
              <PrivateRoute allowedRoles={["STUDENT"]}>
                <BossBattle />
              </PrivateRoute>
            }
          />

          {/* Rutas Protegidas para Profesores */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute allowedRoles={["TEACHER"]}>
                <TeacherDashboard />
              </PrivateRoute>
            }
          />

          {/* Redirección por defecto si no encuentra la ruta */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </GameProvider>
    </AuthProvider>
  );
}

export default App;
