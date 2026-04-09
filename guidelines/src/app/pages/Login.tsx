import { useState } from "react";
import { useNavigate } from "react-router";
import { Lock, User } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - en producción aquí iría la autenticación real
    if (username && password) {
      navigate("/app");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-2" style={{ color: "#D32F2F" }}>
            Sebas Sport
          </h1>
          <h2 className="text-2xl">Iniciar Sesión</h2>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm mb-2">Usuario</label>
            <div className="relative">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
                placeholder="Ingresa tu usuario"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">Contraseña</label>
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
                placeholder="Ingresa tu contraseña"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-lg text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            style={{ backgroundColor: "#D32F2F" }}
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
      </div>
    </div>
  );
}
