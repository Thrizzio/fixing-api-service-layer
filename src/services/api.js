import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      console.warn("Unauthorized access");
    }

    if (status === 403) {
      console.warn("Forbidden");
    }

    if (status >= 500) {
      console.warn("Server error");
    }

    return Promise.reject(error);
  }
);

export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export const getCategories = async () => {
  const response = await api.get("/products/categories");
  return response.data;
};

export const addToCart = async (productId) => {
  const response = await api.post("/carts", {
    userId: 1,
    date: new Date().toISOString(),
    products: [
      {
        productId,
        quantity: 1,
      },
    ],
  });

  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const getProductsByCategory = async (category) => {
  const response = await api.get(
    `/products/category/${category}`
  );

  return response.data;
};

export const submitReview = async (productId) => {
  const response = await api.post("/users", {
    productId,
    rating: 5,
  });

  return response.data;
};

export const getUser = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export const updateUser = async (id, data) => {
  const response = await api.put(`/users/${id}`, data);
  return response.data;
};

export const getUserCart = async (userId = 1) => {
  const response = await api.get(`/carts/user/${userId}`);
  return response.data;
};

export const deleteCart = async (cartId) => {
  const response = await api.delete(`/carts/${cartId}`);
  return response.data;
};

export default api;