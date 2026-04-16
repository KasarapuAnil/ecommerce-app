import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com",
});

export const getProducts = (limit = 10, skip = 0, select = "") => 
  API.get(`/products?limit=${limit}&skip=${skip}${select ? `&select=${select}` : ""}`);

export const searchProducts = (query, limit = 10, skip = 0) => 
  API.get(`/products/search?q=${query}&limit=${limit}&skip=${skip}`);

export const getCategories = () => API.get("/products/categories");

export const getProductsByCategory = (cat, limit = 10, skip = 0) =>
  API.get(`/products/category/${cat}?limit=${limit}&skip=${skip}`);

export const getProductDetails = (id) => API.get(`/products/${id}`);
