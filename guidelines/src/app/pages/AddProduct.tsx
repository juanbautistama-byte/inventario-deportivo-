import { useState } from "react";
import { useNavigate } from "react-router";
import { Save, X } from "lucide-react";

export default function AddProduct() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para guardar el producto
    alert("Producto agregado exitosamente");
    navigate("/app/inventory");
  };

  const categories = [
    "Fútbol",
    "Baloncesto",
    "Tenis",
    "Calzado",
    "Ropa",
    "Accesorios",
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Agregar Producto</h1>

      <div className="max-w-2xl bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-semibold mb-2">
              Nombre del producto
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
              placeholder="Ej: Balón Adidas"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Categoría</label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
              required
            >
              <option value="">Selecciona una categoría</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Precio</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
              placeholder="50000"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Cantidad</label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
              placeholder="20"
              required
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-lg text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all"
              style={{ backgroundColor: "#FFD700" }}
            >
              <Save size={20} />
              GUARDAR
            </button>

            <button
              type="button"
              onClick={() => navigate("/app/inventory")}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-lg text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all"
              style={{ backgroundColor: "#D32F2F" }}
            >
              <X size={20} />
              CANCELAR
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
