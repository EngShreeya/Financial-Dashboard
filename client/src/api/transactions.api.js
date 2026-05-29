import axiosInstance from "./axios";

export const getTransactions = async () => {
  const response = await axiosInstance.get("/financial-records");

  return response.data;
};
export const createTransaction = async (transactionData) => {
  const response = await axiosInstance.post(
    "/financial-records",
    transactionData
  );

  return response.data;
};
export const deleteTransaction = async (id) => {
  const response = await axiosInstance.delete(
    `/financial-records/${id}`
  );

  return response.data;
};