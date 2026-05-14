import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { getProductos, deleteProducto } from "../../services/api";

type Product = {
  id?: number;
  nombre: string;
  categoria?: string;
  precio: number;
  stock: number;
};

export default function Inventory() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProductos();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (confirm(`¿Estás seguro de eliminar ${name}?`)) {
      try {
        await deleteProducto(id);
        fetchProducts(); // Refetch after delete
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Error al eliminar el producto");
      }
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Inventario</h1>
        <button
          onClick={() => navigate("/app/inventory/add")}
          className="flex items-center gap-2 px-6 py-3 rounded-lg text-white font-bold shadow-lg hover:shadow-xl transition-all"
          style={{ backgroundColor: "#d92020" }}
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
            {products.length > 0 ? (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 font-semibold">{product.nombre}</td>
                  <td className="px-6 py-4">{product.categoria || "Sin categoría"}</td>
                  <td className="px-6 py-4">
                    ${product.precio.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        product.stock > 15
                          ? "bg-green-100 text-green-700"
                          : product.stock > 5
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {product.stock}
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
                      onClick={() => product.id && handleDelete(product.id, product.nombre)}
                        className="p-2 rounded-lg text-white hover:shadow-md transition-all"
                        style={{ backgroundColor: "#D32F2F" }}
                        title="Eliminar"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                  No hay productos registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
