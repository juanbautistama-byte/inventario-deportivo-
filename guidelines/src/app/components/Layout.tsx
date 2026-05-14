import { useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, Package, Users, LogOut } from "lucide-react";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!sessionStorage.getItem("usuarioLogueado")) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("usuarioLogueado");
    navigate("/", { replace: true });
  };

  const menuItems = [
    { path: "/app", label: "Inicio", icon: Home },
    { path: "/app/inventory", label: "Inventario", icon: Package },
    { path: "/app/users", label: "Usuarios", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Menú lateral */}
      <aside className="w-64 bg-white shadow-lg">
        <div
          className="h-20 flex items-center justify-center border-b-4"
          style={{ borderColor: "#D32F2F" }}
        >
          <h1 className="text-2xl font-bold" style={{ color: "#D32F2F" }}>
            Sebas Sport
          </h1>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all ${
                  isActive
                    ? "shadow-md"
                    : "hover:bg-gray-100"
                }`}
                style={
                  isActive
                    ? { backgroundColor: "#FFD700" }
                    : undefined
                }
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold hover:bg-red-50 transition-all mt-8"
            style={{ color: "#D32F2F" }}
          >
            <LogOut size={20} />
            Cerrar sesión
          </button>
        </nav>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
