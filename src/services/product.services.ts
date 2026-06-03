
import { api } from "./api";

export const getProduct = (id: string) => {
  return api(`/products/${id}`);
};