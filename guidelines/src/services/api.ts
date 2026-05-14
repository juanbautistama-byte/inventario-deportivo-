import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export type Usuario = {
  id: number;
  nombre: string;
  correo: string;
  edad: number;
  rol: string;
  estado: boolean;
  contraseña: string;
};

export type UsuarioRequest = Omit<Usuario, "id">;

type Producto = {
  id?: number;
  nombre: string;
  categoria?: string;
  precio: number;
  stock: number;
};

// Health
export const getHealth = async (): Promise<any> => {
  const response = await axios.get(`${API_BASE_URL}/health`);
  return response.data;
};

// Usuarios
export const crearUsuario = async (usuario: UsuarioRequest): Promise<Usuario> => {
  const response = await axios.post(`${API_BASE_URL}/usuarios`, usuario);
  return response.data;
};

export const obtenerUsuarios = async (): Promise<Usuario[]> => {
  const response = await axios.get(`${API_BASE_URL}/usuarios`);
  return response.data;
};

export const getUsuarioById = async (id: number): Promise<Usuario> => {
  const response = await axios.get(`${API_BASE_URL}/usuarios/${id}`);
  return response.data;
};

export const actualizarUsuario = async (
  id: number,
  usuario: UsuarioRequest
): Promise<Usuario> => {
  const response = await axios.put(`${API_BASE_URL}/usuarios/${id}`, usuario);
  return response.data;
};

export const eliminarUsuario = async (id: number): Promise<void> => {
  const response = await axios.delete(`${API_BASE_URL}/usuarios/${id}`);
  return response.data;
};

// Productos
export const createProducto = async (producto: Producto): Promise<Producto> => {
  const response = await axios.post(`${API_BASE_URL}/productos`, producto);
  return response.data;
};

export const getProductos = async (): Promise<Producto[]> => {
  const response = await axios.get(`${API_BASE_URL}/productos`);
  return response.data;
};

export const getProductoById = async (id: number): Promise<Producto> => {
  const response = await axios.get(`${API_BASE_URL}/productos/${id}`);
  return response.data;
};

export const updateProducto = async (id: number, producto: Producto): Promise<Producto> => {
  const response = await axios.put(`${API_BASE_URL}/productos/${id}`, producto);
  return response.data;
};

export const deleteProducto = async (id: number): Promise<void> => {
  const response = await axios.delete(`${API_BASE_URL}/productos/${id}`);
  return response.data;
};