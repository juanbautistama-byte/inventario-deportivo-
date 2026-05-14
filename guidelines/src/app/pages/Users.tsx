"use client";

import { useState, useEffect, type ChangeEvent } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Shield,
  User as UserIcon,
  X,
} from "lucide-react";

import {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from "../../services/api";

type User = {
  id?: number;
  nombre: string;
  correo: string;
  edad: number;
  rol: string;
  contraseña: string;
  estado?: boolean;
};

type UserFormData = {
  id?: number;
  name: string;
  email: string;
  age: number | "";
  role: string;
  password: string;
};

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [formData, setFormData] = useState<UserFormData>({
    name: "",
    email: "",
    age: "",
    role: "",
    password: "",
  });

  // ===============================
  // CARGAR USUARIOS
  // ===============================

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await obtenerUsuarios();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  // ===============================
  // MENSAJES
  // ===============================

  const showMessage = (type: "success" | "error", text: string) => {
    setMessage({ type, text });

    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  // ===============================
  // LIMPIAR FORMULARIO
  // ===============================

  const limpiarFormulario = () => {
    setFormData({
      name: "",
      email: "",
      age: "",
      role: "",
      password: "",
    });

    setEditingId(null);

    setShowForm(false);
  };

  // ===============================
  // INPUTS
  // ===============================

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "age" ? (value ? parseInt(value) : "") : value,
    }));
  };

  // ===============================
  // VALIDACIONES
  // ===============================

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      showMessage("error", "El nombre es requerido");
      return false;
    }

    if (!formData.email.trim()) {
      showMessage("error", "El correo es requerido");
      return false;
    }

    const edad = Number(formData.age);
    if (!formData.age || Number.isNaN(edad) || edad <= 0) {
      showMessage("error", "La edad es requerida y debe ser mayor a 0");
      return false;
    }

    if (!formData.role) {
      showMessage("error", "El rol es requerido");
      return false;
    }

    if (!formData.password.trim()) {
      showMessage("error", "La contraseña es requerida");
      return false;
    }

    return true;
  };

  // ===============================
  // GUARDAR USUARIO
  // ===============================

  const guardarUsuario = async () => {
    if (!validateForm()) return;

    try {
      const edad = Number(formData.age);
      const usuarioData = {
        nombre: formData.name,
        correo: formData.email,
        edad,
        rol: formData.role,
        contraseña: formData.password,
        estado: true,
      };

      if (editingId) {
        await actualizarUsuario(editingId, usuarioData);

        showMessage("success", "Usuario actualizado correctamente");
      } else {
        await crearUsuario(usuarioData);

        showMessage("success", "Usuario creado correctamente");
      }

      await fetchUsers();

      limpiarFormulario();
    } catch (error) {
      console.error("Error guardando usuario:", error);

      showMessage("error", "Error al guardar usuario");
    }
  };

  // ===============================
  // ELIMINAR
  // ===============================

  const handleDelete = async (id: number, nombre: string) => {
    if (confirm(`¿Estás seguro de eliminar a ${nombre}?`)) {
      try {
        await eliminarUsuario(id);

        await fetchUsers();

        showMessage("success", "Usuario eliminado");
      } catch (error) {
        console.error("Error deleting user:", error);

        showMessage("error", "Error al eliminar usuario");
      }
    }
  };

  // ===============================
  // EDITAR
  // ===============================

  const editarUsuario = (user: User) => {
    setFormData({
      id: user.id,
      name: user.nombre,
      email: user.correo,
      age: user.edad,
      role: user.rol,
      password: user.contraseña,
    });

    setEditingId(user.id || null);

    setShowForm(true);
  };

  // ===============================
  // NUEVO USUARIO
  // ===============================

  const handleAddUser = () => {
    setEditingId(null);

    setFormData({
      name: "",
      email: "",
      age: "",
      role: "",
      password: "",
    });

    setShowForm(true);
  };

  // ===============================
  // RENDER
  // ===============================

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">👤 Gestión de Usuarios</h1>

        <button
          onClick={handleAddUser}
          className="flex items-center gap-2 px-6 py-3 rounded-lg text-white font-bold shadow-lg hover:shadow-xl transition-all"
          style={{ backgroundColor: "#D32F2F" }}
        >
          <Plus size={20} />
          Nuevo Usuario
        </button>
      </div>

      {/* MENSAJES */}

      {message && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-center justify-between ${
            message.type === "success"
              ? "bg-green-100 text-green-700 border border-green-300"
              : "bg-red-100 text-red-700 border border-red-300"
          }`}
        >
          <span>{message.text}</span>

          <button
            onClick={() => setMessage(null)}
            className="hover:opacity-70"
          >
            <X size={20} />
          </button>
        </div>
      )}

      {/* FORMULARIO */}

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 border-l-4 border-blue-500">
          <h2 className="text-2xl font-bold mb-6">
            {editingId ? "✏️ Editar Usuario" : "➕ Nuevo Usuario"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* NOMBRE */}

            <div>
              <label className="block text-sm font-semibold mb-2">
                Nombre completo *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Ej: Juan Pérez"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            {/* EMAIL */}

            <div>
              <label className="block text-sm font-semibold mb-2">
                Correo electrónico *
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Ej: correo@email.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            {/* EDAD */}

            <div>
              <label className="block text-sm font-semibold mb-2">
                Edad *
              </label>

              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                placeholder="Ej: 22"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            {/* ROL */}

            <div>
              <label className="block text-sm font-semibold mb-2">
                Rol *
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">-- Selecciona un rol --</option>
                <option value="admin">Admin</option>
                <option value="user">Usuario</option>
              </select>
            </div>

            {/* PASSWORD */}

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                Contraseña *
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Contraseña"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          {/* BOTONES */}

          <div className="flex gap-3 mt-6">
            <button
              onClick={guardarUsuario}
              className="flex-1 px-6 py-2 bg-green-600 text-white font-bold rounded-lg"
            >
              💾 Guardar
            </button>

            <button
              onClick={limpiarFormulario}
              className="flex-1 px-6 py-2 bg-gray-400 text-white font-bold rounded-lg"
            >
              ✖ Cancelar
            </button>
          </div>
        </div>
      )}

      {/* TABLA */}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead style={{ backgroundColor: "#FFD700" }}>
            <tr>
              <th className="px-6 py-4 text-left font-bold">ID</th>
              <th className="px-6 py-4 text-left font-bold">Nombre</th>
              <th className="px-6 py-4 text-left font-bold">Correo</th>
              <th className="px-6 py-4 text-left font-bold">Edad</th>
              <th className="px-6 py-4 text-left font-bold">Rol</th>
              <th className="px-6 py-4 text-left font-bold">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="px-6 py-4">{user.id}</td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{
                          backgroundColor:
                            user.rol === "admin"
                              ? "#D32F2F"
                              : "#FFD700",
                        }}
                      >
                        {user.rol === "admin" ? (
                          <Shield size={20} className="text-white" />
                        ) : (
                          <UserIcon size={20} />
                        )}
                      </div>

                      <span className="font-semibold">
                        {user.nombre}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">{user.correo}</td>

                  <td className="px-6 py-4">{user.edad}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        user.rol === "admin"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {user.rol}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => editarUsuario(user)}
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: "#FFD700" }}
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() =>
                          user.id &&
                          handleDelete(user.id, user.nombre)
                        }
                        className="p-2 rounded-lg text-white"
                        style={{ backgroundColor: "#D32F2F" }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-4 text-center text-gray-500"
                >
                  No hay usuarios registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}