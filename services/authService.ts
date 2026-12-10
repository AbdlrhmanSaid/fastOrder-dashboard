import api from "@/lib/axios";

export const createAdmin = async (payload: {
  username: string;
  password: string;
}) => {
  const { data } = await api.post("/auth/admins", payload);
  return data;
};

export const changePassword = async (payload: {
  currentPassword: string;
  newPassword: string;
}) => {
  const { data } = await api.put("/auth/password", payload);
  return data;
};
