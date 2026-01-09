import axiosInstance from "./axiosInstance";

// GET
export const getProducts = async () => {
  const response = await axiosInstance.get("/products");
  return response.data;
};

// POST
export const addProduct = async (data) => {
  const response = await axiosInstance.post("/products", data);
  return response.data;
};

// PUT
export const updateProduct = async (id, data) => {
  const response = await axiosInstance.put(`/products/${id}`, data);
  return response.data;
};

// DELETE
export const deleteProduct = async (id) => {
  await axiosInstance.delete(`/products/${id}`);
};
