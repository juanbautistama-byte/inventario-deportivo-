import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

type Usuario = {
  id?: number;
  name: string;
  username?: string;
  email: string;
  age: number;
  role: string;
  password: string;
};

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
export const createUsuario = async (usuario: Usuario): Promise<Usuario> => {
  const response = await axios.post(`${API_BASE_URL}/usuarios`, usuario);
  return response.data;
};

export const getUsuarios = async (): Promise<Usuario[]> => {
  const response = await axios.get(`${API_BASE_URL}/usuarios`);
  return response.data;
};

export const getUsuarioById = async (id: number): Promise<Usuario> => {
  const response = await axios.get(`${API_BASE_URL}/usuarios/${id}`);
  return response.data;
};

export const updateUsuario = async (id: number, usuario: Usuario): Promise<Usuario> => {
  const response = await axios.put(`${API_BASE_URL}/usuarios/${id}`, usuario);
  return response.data;
};

export const deleteUsuario = async (id: number): Promise<void> => {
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