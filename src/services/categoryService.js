import axios from "axios";

const BASE_URL = "http://localhost:8080/api/categories";

export const getCategories = () => axios.get(BASE_URL);

export const addCategory = (category) =>
  axios.post(BASE_URL, { name: category.name });
