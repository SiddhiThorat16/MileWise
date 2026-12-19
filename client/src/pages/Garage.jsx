// E:\Frigga Cloud Company\MileWise\client\src\pages\Garage.jsx


import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CarFront, Plus, X } from "lucide-react";

import VehicleCard from "../components/VehicleCard";
import VehicleForm from "../components/VehicleForm";
import AppShell from "../components/AppShell";

import {
  getVehicles,
  addVehicle,
  updateVehicle,
  deleteVehicle,
} from "../services/vehicleService";

function Garage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getVehicles();
      setVehicles(data.vehicles || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load your vehicles."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  const handleAdd = async (vehicleData) => {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await addVehicle(vehicleData);
      setShowForm(false);
      setSelectedVehicle(null);
      setSuccess("Vehicle added successfully.");
      await fetchVehicles();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to add vehicle."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (vehicleData) => {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await updateVehicle(selectedVehicle._id, vehicleData);
      setShowForm(false);
      setSelectedVehicle(null);
      setSuccess("Vehicle updated successfully.");
      await fetchVehicles();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update vehicle."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (vehicle) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${vehicle.brand} ${vehicle.model}?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteVehicle(vehicle._id);
      setSuccess("Vehicle deleted successfully.");
      await fetchVehicles();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete vehicle."
      );
    }
  };

  const openAddForm = () => {
    setSelectedVehicle(null);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const openEditForm = (vehicle) => {
    setSelectedVehicle(vehicle);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const closeForm = () => {
    if (saving) return;
    setShowForm(false);
    setSelectedVehicle(null);
  };

  return (
    <>
    <AppShell
      eyebrow="Vehicle Management"
      title="My Garage"
      actions={
        <button onClick={openAddForm} className="primary-button">
          <Plus size={18} />
          <span>Add Vehicle</span>
        </button>
      }
    >
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
              Vehicle Management
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              My Garage
            </h2>
            <p className="mt-2 text-slate-500">
              Manage all your vehicles in one place.
            </p>
          </div>

        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total Vehicles</p>
            <p className="mt-2 text-3xl font-bold text-blue-950">
              {vehicles.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Vehicle Categories</p>
            <p className="mt-2 text-3xl font-bold text-blue-950">
              {new Set(vehicles.map((vehicle) => vehicle.fuelType)).size}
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

        {loading ? (
          <div className="rounded-xl bg-white p-12 text-center text-slate-500">
            Loading your vehicles...
          </div>
        ) : vehicles.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <CarFront size={48} className="mx-auto text-slate-400" />

            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              Your garage is empty
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Add your first vehicle to start managing its service history.
            </p>

            <button
              onClick={openAddForm}
              className="mt-6 rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Add Your First Vehicle
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle._id}
                vehicle={vehicle}
                onEdit={openEditForm}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </AppShell>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {selectedVehicle ? "Edit Vehicle" : "Add New Vehicle"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your vehicle information below.
                </p>
              </div>

              <button
                onClick={closeForm}
                disabled={saving}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <VehicleForm
              initialData={selectedVehicle}
              onSubmit={selectedVehicle ? handleUpdate : handleAdd}
              onCancel={closeForm}
              loading={saving}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Garage;
