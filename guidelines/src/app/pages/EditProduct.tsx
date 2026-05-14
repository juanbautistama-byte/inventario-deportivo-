import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Save, X } from "lucide-react";
import { getProductoById, updateProducto } from "../../services/api";

export default function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const productId = id ? parseInt(id, 10) : null;
  const [formData, setFormData] = useState({
    nombre: "",
    categoria: "",
    precio: "",
    stock: "",
  });

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    if (!productId) return;
    try {
      const product = await getProductoById(productId);
      setFormData({
        nombre: product.nombre,
        categoria: product.categoria ?? "",
        precio: product.precio.toString(),
        stock: product.stock.toString(),
      });
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productId) return;
    try {
      await updateProducto(productId, {
        nombre: formData.nombre,
        categoria: formData.categoria,
        precio: parseFloat(formData.precio),
        stock: parseInt(formData.stock),
      });
      alert("Producto actualizado exitosamente");
      navigate("/app/inventory");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Error al actualizar el producto");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Editar Producto</h1>

      <div className="max-w-2xl bg-white rounded-lg shadow-md p-8">
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            Editando producto ID: {id}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-semibold mb-2">
              Nombre del producto
            </label>
            <input
              type="text"
              value={formData.nombre}
              onChange={(e) =>
                setFormData({ ...formData, nombre: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Categoría</label>
            <input
              type="text"
              value={formData.categoria}
              onChange={(e) =>
                setFormData({ ...formData, categoria: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
              placeholder="Ej: Ropa deportiva"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Precio</label>
            <input
              type="number"
              value={formData.precio}
              onChange={(e) =>
                setFormData({ ...formData, precio: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Stock</label>
            <input
              type="number"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#FFD700] focus:outline-none transition-colors"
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
              ACTUALIZAR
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
