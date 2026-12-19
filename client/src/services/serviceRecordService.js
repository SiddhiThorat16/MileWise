// E:\Frigga Cloud Company\MileWise\client\src\services\serviceRecordService.js


import api from "./api";

export const getServiceRecords = async (vehicleId) => {
  const response = await api.get(`/service-records/vehicle/${vehicleId}`);
  return response.data;
};

export const addServiceRecord = async (vehicleId, recordData) => {
  const response = await api.post(
    `/service-records/vehicle/${vehicleId}`,
    recordData
  );
  return response.data;
};

export const updateServiceRecord = async (recordId, recordData) => {
  const response = await api.put(`/service-records/${recordId}`, recordData);
  return response.data;
};

export const deleteServiceRecord = async (recordId) => {
  const response = await api.delete(`/service-records/${recordId}`);
  return response.data;
};
