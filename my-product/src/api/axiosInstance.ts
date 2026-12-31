import axios from "axios";
import type { ProductDto, ProductInput } from "../types/Product";
import { data } from "react-router-dom";

const instance = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// const api = axios.create({
//   baseURL: "http://localhost:8080/api",
//   headers: { "Content-Type": "application/json" },
// });

export const ProductApi = {
  getList: () => instance.get<ProductDto[]>("/product"),
  insert: (data: ProductInput) => instance.post<string>("/product", data),
  getDetail: (num: number) => instance.get<ProductDto>(`/product/${num}`),
  update: (num: number, data: ProductInput) =>
    instance.put<string>(`/product/${num}`, data),
  delete: (num: number) => instance.delete<string>(`/product/${num}`),
};
