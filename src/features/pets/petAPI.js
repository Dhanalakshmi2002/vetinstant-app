import axios from "../../api/axios";

export const getPetsAPI = async () => {
  const res = await axios.get("/pets");
  return res.data;
};

export const createPetAPI = async (data) => {
  const res = await axios.post("/pets", data);
  return res.data;
};

export const toggleStatusAPI = async ({ id, status }) => {
  const res = await axios.patch(`/pets/${id}`, { status });
  return res.data;
};