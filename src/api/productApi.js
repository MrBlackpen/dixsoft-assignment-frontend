import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/product",
});

export const createProduct = (data) =>
  API.post("/create", data);

export const getProducts = (name) =>
  API.get(`/get?prod_name=${name}`);

export const getAllProducts = () =>
  API.get("/all");

export const deleteProduct = (id) =>
  API.delete("/delete", {
    data: {
      prodId: id,
    },
  });