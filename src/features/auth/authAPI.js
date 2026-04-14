import axios from "../../api/axios";

export const loginAPI = async (data) => {
  const res = await axios.post("/login", data);
  return res.data;
};