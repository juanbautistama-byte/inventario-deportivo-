import { useNavigate } from "react-router";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function Inventory() {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Balón Adidas",
      category: "Fútbol",
      price: 50000,
      quantity: 20,
    },
    {
      id: 2,
      name: "Guayos Nike",
      category: "Calzado",
      price: 120000,
      quantity: 10,
    },
    {
      id: 3,
      name: "Camiseta deportiva",
      category: "Ropa",
      price: 35000,
      quantity: 45,
    },
    {
      id: 4,
      name: "Balón de Baloncesto",
      category: "Baloncesto",
      price: 65000,
      quantity: 15,
    },
    {
      id: 5,
      name: "Raqueta de Tenis",
      category: "Tenis",
      price: 95000,
      quantity: 8,
    },
  ];

  const handleDelete = (id: number, name: string) => {
    if (confirm(`¿Estás seguro de eliminar ${name}?`)) {
      // Aquí iría la lógica de eliminación
      alert("Producto eliminado");
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Inventario</h1>
        <button
          onClick={() => navigate("/app/inventory/add")}
          className="flex items-center gap-2 px-6 py-3 rounded-lg text-white font-bold shadow-lg hover:shadow-xl transition-all"
          style={{ backgroundColor: "#D32F2F" }}
        >
          <Plus size={20} />
          Agregar Producto
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead style={{ backgroundColor: "#FFD700" }}>
            <tr>
              <th className="px-6 py-4 text-left font-bold">Producto</th>
              <th className="px-6 py-4 text-left font-bold">Categoría</th>
              <th className="px-6 py-4 text-left font-bold">Precio</th>
              <th className="px-6 py-4 text-left font-bold">Cantidad</th>
              <th className="px-6 py-4 text-left font-bold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 font-semibold">{product.name}</td>
                <td className="px-6 py-4">{product.category}</td>
                <td className="px-6 py-4">
                  ${product.price.toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      product.quantity > 15
                        ? "bg-green-100 text-green-700"
                        : product.quantity > 5
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.quantity}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        navigate(`/app/inventory/edit/${product.id}`)
                      }
                      className="p-2 rounded-lg hover:shadow-md transition-all"
                      style={{ backgroundColor: "#FFD700" }}
                      title="Editar"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id, product.name)}
                      className="p-2 rounded-lg text-white hover:shadow-md transition-all"
                      style={{ backgroundColor: "#D32F2F" }}
                      title="Eliminar"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
