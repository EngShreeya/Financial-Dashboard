import axiosInstance from "./axios";

export const getDashboardData = async () => {
  const response = await axiosInstance.get("/dashboard/summary");

  return response.data;
};