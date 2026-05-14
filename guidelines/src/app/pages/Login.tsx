import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Lock, User } from "lucide-react";
// @ts-ignore
import api from "../../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "exito" | "">("");

  useEffect(() => {
    // Si el usuario ya está logueado, lo llevamos directo al dashboard
    if (sessionStorage.getItem("usuarioLogueado")) {
      navigate("/app");
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const correo = username.trim();
    const passwordValue = password.trim();

    // Validación básica antes de llamar a la API
    if (!correo || !passwordValue) {
      showMessage("Por favor ingresa correo y contraseña", "error");
      return;
    }

    // Simulación de login para credenciales de prueba
    if (correo === "admin@email.com" && passwordValue === "admin123") {
      const usuario = {
        id: 1,
        nombre: "Sebastian Admin",
        email: "admin@email.com",
        rol: "Admin"
      };
      sessionStorage.setItem("usuarioLogueado", JSON.stringify(usuario));
      showMessage(`Bienvenido, ${usuario.nombre}!`, "exito");

      // Redirigimos al dashboard después de 1 segundo
      setTimeout(() => {
        navigate("/app");
      }, 1000);
      return;
    }

    try {
      // Llamada real a la API (comentada hasta que esté disponible)
      // const response = await api.post("/usuarios/login", {
      //   correo,
      //   password: passwordValue,
      // });

      // const usuario = response.data;
      // sessionStorage.setItem("usuarioLogueado", JSON.stringify(usuario));

      // showMessage(`Bienvenido, ${usuario.nombre}!`, "exito");

      // // Redirigimos al dashboard después de 1 segundo
      // setTimeout(() => {
      //   navigate("/app");
      // }, 1000);

      throw new Error("API no disponible - usar credenciales de prueba");
    } catch (error: any) {
      const errorMessage = error.response?.data?.mensaje || "Correo o contraseña incorrectos";
      showMessage(errorMessage, "error");
    }
  };

  const showMessage = (text: string, type: "error" | "exito") => {
    setMessage(text);
    setMessageType(type);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-2" style={{ color: "#D32F2F" }}>
            Sebas Sport
          </h1>
          <h2 className="text-2xl">🔐 Iniciar Sesión</h2>
          <p className="text-gray-600 mt-2">API Aula - Panel de administración</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm mb-2 font-bold text-gray-700">Correo electrónico</label>
            <div className="relative">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
                placeholder="usuario@email.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2 font-bold text-gray-700">Contraseña</label>
            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
                placeholder="Tu contraseña"
                required
              />
            </div>
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={() => alert("Funcionalidad de recuperación de contraseña no implementada aún.")}
              className="text-sm text-gray-600 hover:text-gray-800 underline"
            >
              Olvidé mi contraseña
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-lg text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            style={{ backgroundColor: "#4CAF50" }}
          >
            INGRESAR
          </button>

          <button
            type="button"
            onClick={() => navigate("/register")}
            className="w-full py-4 rounded-lg font-bold text-lg border-2 transition-all hover:shadow-md"
            style={{
              backgroundColor: "#FFD700",
              borderColor: "#FFD700",
            }}
          >
            REGISTRAR USUARIO
          </button>
        </form>

        {message && (
          <div
            className={`mt-4 p-3 rounded-lg text-sm ${
              messageType === "error"
                ? "bg-red-100 text-red-700 border border-red-400"
                : "bg-green-100 text-green-700 border border-green-400"
            }`}
          >
            {message}
          </div>
        )}

        <p className="text-center mt-6 text-sm text-gray-600">
          Usuario de prueba: <strong>admin@email.com</strong> / <strong>admin123</strong>
        </p>
      </div>
    </div>
  );
}
