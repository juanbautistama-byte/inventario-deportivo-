import { Package, Users, TrendingUp, ShoppingBag } from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      label: "Productos",
      value: "156",
      icon: Package,
      color: "#FFD700",
    },
    {
      label: "Categorías",
      value: "12",
      icon: ShoppingBag,
      color: "#D32F2F",
    },
    {
      label: "Usuarios",
      value: "8",
      icon: Users,
      color: "#FFD700",
    },
    {
      label: "Ventas del mes",
      value: "$2.5M",
      icon: TrendingUp,
      color: "#D32F2F",
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          Bienvenido a Sebas Sport
        </h1>
        <p className="text-xl text-gray-600">
          Sistema de Inventario Deportivo
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: stat.color + "20" }}
                >
                  <Icon size={24} style={{ color: stat.color }} />
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Actividad reciente</h2>
          <div className="space-y-3">
            {[
              "Nuevo producto agregado: Balón Adidas",
              "Usuario admin actualizó inventario",
              "10 productos vendidos hoy",
              "Nuevo usuario registrado: Carlos",
            ].map((activity, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: i % 2 === 0 ? "#FFD700" : "#D32F2F" }}
                />
                <p className="text-sm">{activity}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Categorías populares</h2>
          <div className="space-y-3">
            {[
              { name: "Fútbol", count: 45 },
              { name: "Baloncesto", count: 32 },
              { name: "Calzado", count: 28 },
              { name: "Accesorios", count: 24 },
            ].map((category, i) => (
              <div key={i} className="flex items-center justify-between">
                <span>{category.name}</span>
                <span
                  className="px-3 py-1 rounded-full text-sm font-semibold"
                  style={{
                    backgroundColor: i % 2 === 0 ? "#FFD700" : "#D32F2F",
                    color: "white",
                  }}
                >
                  {category.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
