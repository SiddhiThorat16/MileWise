// E:\Frigga Cloud Company\MileWise\client\src\components\ServiceHistory.jsx


import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardList,
  Plus,
  Wrench,
  X,
} from "lucide-react";

import { getVehicles } from "../services/vehicleService";

import {
  getServiceRecords,
  addServiceRecord,
  updateServiceRecord,
  deleteServiceRecord,
} from "../services/serviceRecordService";

import ServiceRecordCard from "../components/ServiceRecordCard";
import ServiceRecordForm from "../components/ServiceRecordForm";
import AppShell from "../components/AppShell";

function ServiceHistory() {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState("");

  const [records, setRecords] = useState([]);

  const [loadingVehicles, setLoadingVehicles] = useState(true);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const selectedVehicle = vehicles.find(
    (vehicle) => vehicle._id === selectedVehicleId
  );

  const fetchVehicles = useCallback(async () => {
    setLoadingVehicles(true);
    setError("");

    try {
      const data = await getVehicles();
      const vehicleList = data.vehicles || [];

      setVehicles(vehicleList);

      setSelectedVehicleId((currentId) => {
        if (vehicleList.some((vehicle) => vehicle._id === currentId)) {
          return currentId;
        }

        return vehicleList[0]?._id || "";
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load your vehicles."
      );
    } finally {
      setLoadingVehicles(false);
    }
  }, []);

  const fetchRecords = useCallback(async () => {
    if (!selectedVehicleId) {
      setRecords([]);
      return;
    }

    setLoadingRecords(true);
    setError("");

    try {
      const data = await getServiceRecords(selectedVehicleId);
      setRecords(data.serviceRecords || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load service history."
      );
      setRecords([]);
    } finally {
      setLoadingRecords(false);
    }
  }, [selectedVehicleId]);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const handleAdd = async (recordData) => {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await addServiceRecord(selectedVehicleId, recordData);
      setShowForm(false);
      setSelectedRecord(null);
      setSuccess("Service record added successfully.");
      await fetchRecords();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to add service record."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (recordData) => {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await updateServiceRecord(selectedRecord._id, recordData);
      setShowForm(false);
      setSelectedRecord(null);
      setSuccess("Service record updated successfully.");
      await fetchRecords();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update service record."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (record) => {
    const confirmed = window.confirm(
      `Delete the "${record.serviceType}" service record?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteServiceRecord(record._id);
      setSuccess("Service record deleted successfully.");
      await fetchRecords();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete service record."
      );
    }
  };

  const openAddForm = () => {
    setSelectedRecord(null);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const openEditForm = (record) => {
    setSelectedRecord(record);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const closeForm = () => {
    if (saving) return;
    setShowForm(false);
    setSelectedRecord(null);
  };

  const totalExpenses = records.reduce(
    (total, record) => total + Number(record.cost || 0),
    0
  );

  if (loadingVehicles) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-500">
        Loading your vehicles...
      </div>
    );
  }

  return (
    <>
      <AppShell
        eyebrow="Vehicle Maintenance"
        title="Service History"
        actions={
          <button
            onClick={openAddForm}
            disabled={!selectedVehicleId}
            className="primary-button"
          >
            <Plus size={18} />
            <span>Add Record</span>
          </button>
        }
      >
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
              Vehicle Maintenance
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Service History
            </h2>

            <p className="mt-2 text-slate-500">
              Record and manage your vehicle services and repairs.
            </p>
          </div>

        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        {vehicles.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Wrench size={45} className="mx-auto text-slate-400" />

            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              No vehicles found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Add a vehicle to My Garage before recording its service history.
            </p>

            <Link
              to="/garage"
              className="mt-6 inline-flex rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Go to My Garage
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Select Vehicle
              </label>

              <select
                value={selectedVehicleId}
                onChange={(event) => {
                  setSelectedVehicleId(event.target.value);
                  setSuccess("");
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-100 sm:max-w-md"
              >
                {vehicles.map((vehicle) => (
                  <option key={vehicle._id} value={vehicle._id}>
                    {vehicle.brand} {vehicle.model} - {vehicle.registrationNumber}
                  </option>
                ))}
              </select>

              {selectedVehicle && (
                <p className="mt-3 text-sm text-slate-500">
                  Showing service records for{" "}
                  <span className="font-semibold text-slate-800">
                    {selectedVehicle.brand} {selectedVehicle.model}
                  </span>
                </p>
              )}
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-slate-500">Total Service Records</p>
                <p className="mt-2 text-3xl font-bold text-blue-950">
                  {records.length}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-slate-500">
                  Total Service Expenses
                </p>
                <p className="mt-2 text-3xl font-bold text-blue-950">
                  ₹{totalExpenses.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            {loadingRecords ? (
              <div className="rounded-xl bg-white p-12 text-center text-slate-500">
                Loading service history...
              </div>
            ) : records.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <ClipboardList
                  size={45}
                  className="mx-auto text-slate-400"
                />

                <h3 className="mt-4 text-xl font-semibold text-slate-900">
                  No service records yet
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Add your first service record for this vehicle.
                </p>

                <button
                  onClick={openAddForm}
                  className="mt-6 rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                >
                  Add Service Record
                </button>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {records.map((record) => (
                  <ServiceRecordCard
                    key={record._id}
                    record={record}
                    onEdit={openEditForm}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </AppShell>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {selectedRecord ? "Edit Service Record" : "Add Service Record"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the service details below.
                </p>
              </div>

              <button
                onClick={closeForm}
                disabled={saving}
                aria-label="Close form"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            <ServiceRecordForm
              initialData={selectedRecord}
              onSubmit={selectedRecord ? handleUpdate : handleAdd}
              onCancel={closeForm}
              loading={saving}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default ServiceHistory;
