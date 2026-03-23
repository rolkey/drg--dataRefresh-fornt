import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5180";

const api = axios.create({
  baseURL: baseURL,
});

export interface DocInfo {
  id: string;
  category: string;
  filename: string;
  date: string;
  title: string;
  path: string;
  content?: string;
}

export interface CategoryInfo {
  name: string;
  count: number;
}

export const docsApi = {
  getAllDocs: () => api.get<DocInfo[]>("/docs").then((res) => res.data),

  getCategories: () => api.get<CategoryInfo[]>("/docs/categories").then((res) => res.data),

  getDocsByCategory: (category: string, limit = 10) =>
    api.get<DocInfo[]>(`/docs/category/${category}?limit=${limit}`).then((res) => res.data),

  getDocById: (id: string) => api.get<DocInfo>(`/docs/${id}`).then((res) => res.data),
};
