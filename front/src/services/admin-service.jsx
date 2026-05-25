import apiClient from "../api/api.client.jsx";

const getProviderCount = async () => {
  const res = await apiClient.get("/Admin/ProvidersCount");
  return res.data;
};

const getServiceCount = async () => {
  const res = await apiClient.get("/Admin/ServicesCount");
  return res.data;
};

// SPStatus.Pending = 2
const getPendingProviders = async () => {
  const res = await apiClient.get("/Admin/ProvidersBystatus/2");
  return res.data;
};

const approveProvider = async (id) => {
  return await apiClient.put(`/Admin/ApproveProvider/${id}`);
};

const rejectProvider = async (id) => {
  return await apiClient.put(`/Admin/RejectProvider/${id}`);
};

// ServiceStatus.Pending = 1  ← was incorrectly 2 (Approved)
const getPendingServices = async () => {
  const res = await apiClient.get("/Admin/ServciesBystatus/1");
  return res.data;
};

const approveService = async (id) => {
  return await apiClient.put(`/Admin/ApproveService/${id}`);
};

const rejectService = async (id) => {
  const res = await apiClient.put(`/Admin/RejectService/${id}`);
  return res.data;
};

export const adminService = {
  getProviderCount,
  getServiceCount,
  getPendingProviders,
  approveProvider,
  rejectProvider,
  getPendingServices,
  approveService,
  rejectService,
};
