import { Plus, Pencil, Trash2, Shield, User } from "lucide-react";

export default function Users() {
  const users = [
    {
      id: 1,
      name: "Sebastian Admin",
      username: "admin",
      email: "admin@sebassport.com",
      role: "Admin",
    },
    {
      id: 2,
      name: "Carlos Pérez",
      username: "carlos",
      email: "carlos@sebassport.com",
      role: "Vendedor",
    },
    {
      id: 3,
      name: "María García",
      username: "maria",
      email: "maria@sebassport.com",
      role: "Vendedor",
    },
    {
      id: 4,
      name: "Juan López",
      username: "juan",
      email: "juan@sebassport.com",
      role: "Bodega",
    },
  ];

  const handleDelete = (id: number, name: string) => {
    if (confirm(`¿Estás seguro de eliminar al usuario ${name}?`)) {
      alert("Usuario eliminado");
    }
  };

  const handleAddUser = () => {
    alert("Función de agregar usuario - aquí iría un modal o formulario");
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Usuarios</h1>
        <button
          onClick={handleAddUser}
          className="flex items-center gap-2 px-6 py-3 rounded-lg text-white font-bold shadow-lg hover:shadow-xl transition-all"
          style={{ backgroundColor: "#D32F2F" }}
        >
          <Plus size={20} />
          Agregar Usuario
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead style={{ backgroundColor: "#FFD700" }}>
            <tr>
              <th className="px-6 py-4 text-left font-bold">Nombre</th>
              <th className="px-6 py-4 text-left font-bold">Usuario</th>
              <th className="px-6 py-4 text-left font-bold">Correo</th>
              <th className="px-6 py-4 text-left font-bold">Rol</th>
              <th className="px-6 py-4 text-left font-bold">Acción</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor:
                          user.role === "Admin" ? "#D32F2F" : "#FFD700",
                      }}
                    >
                      {user.role === "Admin" ? (
                        <Shield size={20} className="text-white" />
                      ) : (
                        <User size={20} />
                      )}
                    </div>
                    <span className="font-semibold">{user.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">{user.username}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      user.role === "Admin"
                        ? "bg-red-100 text-red-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        alert(`Editar usuario: ${user.name}`)
                      }
                      className="p-2 rounded-lg hover:shadow-md transition-all"
                      style={{ backgroundColor: "#FFD700" }}
                      title="Editar"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id, user.name)}
                      className="p-2 rounded-lg text-white hover:shadow-md transition-all"
                      style={{ backgroundColor: "#D32F2F" }}
                      title="Eliminar"
                      disabled={user.role === "Admin"}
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

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={24} style={{ color: "#D32F2F" }} />
            <h3 className="font-bold text-lg">Administradores</h3>
          </div>
          <p className="text-3xl font-bold">
            {users.filter((u) => u.role === "Admin").length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <User size={24} style={{ color: "#FFD700" }} />
            <h3 className="font-bold text-lg">Vendedores</h3>
          </div>
          <p className="text-3xl font-bold">
            {users.filter((u) => u.role === "Vendedor").length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <User size={24} style={{ color: "#FFD700" }} />
            <h3 className="font-bold text-lg">Total Usuarios</h3>
          </div>
          <p className="text-3xl font-bold">{users.length}</p>
        </div>
      </div>
    </div>
  );
}
