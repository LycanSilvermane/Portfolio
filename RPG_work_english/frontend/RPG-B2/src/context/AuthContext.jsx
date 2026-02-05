import { createContext, useState, useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode"; // Ojo: importación correcta v4+
import { useNavigate } from "react-router-dom";
import { login as loginApi } from "../api/api";

const AuthContext = createContext();

const API_URL = "http://localhost:8000/api";

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [authTokens, setAuthTokens] = useState(() =>
    localStorage.getItem("authTokens")
      ? JSON.parse(localStorage.getItem("authTokens"))
      : null
  );

  const [user, setUser] = useState(() =>
    localStorage.getItem("authTokens")
      ? jwtDecode(JSON.parse(localStorage.getItem("authTokens")).access)
      : null
  );

  const [loading, setLoading] = useState(true);

  // 2. Función de Login usando tu api.js
  const loginUser = async (e) => {
    e.preventDefault();
    try {
      // Usamos la función que ya creaste en api.js
      const data = await loginApi(
        e.target.username.value,
        e.target.password.value
      );

      setAuthTokens(data);
      const decoded = jwtDecode(data.access);
      setUser(decoded);

      localStorage.setItem("authTokens", JSON.stringify(data));

      // Redirección por rol
      if (decoded.role === "TEACHER") {
        navigate("/dashboard");
      } else {
        navigate("/arena");
      }
    } catch (error) {
      console.error("Error en login:", error);
      alert("Credenciales incorrectas o error de servidor");
    }
  };

  // 3. Logout
  const logoutUser = () => {
    setAuthTokens(null);
    setUser(null);
    localStorage.removeItem("authTokens");
    navigate("/login");
  };

  // 4. Update Token (Refresh)
  const updateToken = async () => {
    if (!authTokens?.refresh) {
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/token/refresh/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh: authTokens.refresh }),
      });

      const data = await response.json();

      if (response.status === 200) {
        // Mantenemos el refresh token anterior si el endpoint no devuelve uno nuevo
        const updatedTokens = {
          access: data.access,
          refresh: data.refresh || authTokens.refresh,
        };
        setAuthTokens(updatedTokens);
        setUser(jwtDecode(data.access));
        localStorage.setItem("authTokens", JSON.stringify(updatedTokens));
      } else {
        logoutUser();
      }
    } catch (error) {
      logoutUser();
    } finally {
      setLoading(false);
    }
  };

  // 5. Ciclo de vida
  useEffect(() => {
    if (loading) {
      updateToken();
    }

    const fourMinutes = 1000 * 60 * 4;
    let interval = setInterval(() => {
      if (authTokens) {
        updateToken();
      }
    }, fourMinutes);

    return () => clearInterval(interval);
  }, [authTokens, loading]);

  const contextData = {
    user,
    authTokens,
    loginUser,
    logoutUser,
  };

  return (
    <AuthContext.Provider value={contextData}>
      {/* No renderizamos la app hasta que el primer check de token termine */}
      {loading ? (
        <div className="text-center mt-5">Cargando sesión...</div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
