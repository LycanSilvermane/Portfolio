import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  // Si el usuario intenta entrar a una ruta que no es de su rol
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirigir según su rol real
    return user.role === "TEACHER" ? (
      <Navigate to="/dashboard" />
    ) : (
      <Navigate to="/arena" />
    );
  }

  return children;
};

export default PrivateRoute;
