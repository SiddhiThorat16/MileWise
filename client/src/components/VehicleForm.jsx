// E:/Frigga Cloud Company/MileWise/client/src/components/VehicleForm.jsx

import { useEffect, useState } from "react";

const currentYear = new Date().getFullYear();

const initialForm = {
  brand: "",
  model: "",
  registrationNumber: "",
  year: currentYear,
  fuelType: "Petrol",
  odometer: "",
};

function VehicleForm({ initialData, onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        brand: initialData.brand || "",
        model: initialData.model || "",
        registrationNumber: initialData.registrationNumber || "",
        year: initialData.year || currentYear,
        fuelType: initialData.fuelType || "Petrol",
        odometer: initialData.odometer ?? "",
      });
    } else {
      setFormData(initialForm);
    }

    setError("");
    setFieldErrors({});
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFieldErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setError("");
  };

  const validateForm = () => {
    const errors = {};

    const brand = formData.brand.trim();
    const model = formData.model.trim();
    const registrationNumber = formData.registrationNumber
      .trim()
      .toUpperCase();

    const year = Number(formData.year);
    const odometer = Number(formData.odometer);

    if (!brand) {
      errors.brand = "Vehicle brand is required.";
    } else if (brand.length > 50) {
      errors.brand = "Brand cannot exceed 50 characters.";
    }

    if (!model) {
      errors.model = "Vehicle model is required.";
    } else if (model.length > 50) {
      errors.model = "Model cannot exceed 50 characters.";
    }

    if (!registrationNumber) {
      errors.registrationNumber = "Registration number is required.";
    } else if (registrationNumber.length > 20) {
      errors.registrationNumber = "Registration number is too long.";
    } else if (
      !/^[A-Z0-9 -]+$/.test(registrationNumber)
    ) {
      errors.registrationNumber =
        "Use only letters, numbers, spaces or hyphens.";
    }

    if (
      !Number.isInteger(year) ||
      year < 1950 ||
      year > currentYear + 1
    ) {
      errors.year = `Enter a valid year between 1950 and ${currentYear + 1}.`;
    }

    if (
      !["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].includes(
        formData.fuelType
      )
    ) {
      errors.fuelType = "Please select a valid fuel type.";
    }

    if (
      formData.odometer === "" ||
      !Number.isFinite(odometer) ||
      odometer < 0
    ) {
      errors.odometer = "Enter a valid odometer reading (0 or greater).";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!validateForm()) {
      return;
    }

    const payload = {
      brand: formData.brand.trim(),
      model: formData.model.trim(),
      registrationNumber: formData.registrationNumber
        .trim()
        .toUpperCase(),
      year: Number(formData.year),
      fuelType: formData.fuelType,
      odometer: Number(formData.odometer),
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      const backendErrors = err.response?.data?.errors;

      if (Array.isArray(backendErrors) && backendErrors.length > 0) {
        const updatedErrors = {};

        backendErrors.forEach((item) => {
          if (item.field) {
            updatedErrors[item.field] = item.message;
          }
        });

        setFieldErrors(updatedErrors);
        setError(
          err.response?.data?.message ||
            "Please correct the highlighted fields."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to save vehicle. Please try again."
        );
      }
    }
  };

  const inputClass = (field) =>
    `w-full rounded-lg border bg-[#fbfcfe] px-4 py-3 text-sm outline-none transition focus:ring-2 ${
      fieldErrors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-slate-300 focus:border-blue-800 focus:ring-blue-100"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Brand */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Brand *
          </label>

          <input
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="e.g. Hyundai"
            className={inputClass("brand")}
            maxLength={50}
            disabled={loading}
          />

          {fieldErrors.brand && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.brand}
            </p>
          )}
        </div>

        {/* Model */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Model *
          </label>

          <input
            name="model"
            value={formData.model}
            onChange={handleChange}
            placeholder="e.g. Creta"
            className={inputClass("model")}
            maxLength={50}
            disabled={loading}
          />

          {fieldErrors.model && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.model}
            </p>
          )}
        </div>

        {/* Registration Number */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Registration Number *
          </label>

          <input
            name="registrationNumber"
            value={formData.registrationNumber}
            onChange={handleChange}
            placeholder="e.g. MH12AB1234"
            className={inputClass("registrationNumber")}
            maxLength={20}
            disabled={loading}
          />

          {fieldErrors.registrationNumber && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.registrationNumber}
            </p>
          )}
        </div>

        {/* Manufacturing Year */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Manufacturing Year *
          </label>

          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            min="1950"
            max={currentYear + 1}
            className={inputClass("year")}
            disabled={loading}
          />

          {fieldErrors.year && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.year}
            </p>
          )}
        </div>

        {/* Fuel Type */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Fuel Type *
          </label>

          <select
            name="fuelType"
            value={formData.fuelType}
            onChange={handleChange}
            className={inputClass("fuelType")}
            disabled={loading}
          >
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="CNG">CNG</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          {fieldErrors.fuelType && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.fuelType}
            </p>
          )}
        </div>

        {/* Odometer */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Current Odometer (KM) *
          </label>

          <input
            type="number"
            name="odometer"
            value={formData.odometer}
            onChange={handleChange}
            placeholder="e.g. 15000"
            min="0"
            step="any"
            className={inputClass("odometer")}
            disabled={loading}
          />

          {fieldErrors.odometer && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.odometer}
            </p>
          )}
        </div>
      </div>

      {/* Form Buttons */}
      <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : initialData
              ? "Update Vehicle"
              : "Add Vehicle"}
        </button>
      </div>
    </form>
  );
}

export default VehicleForm;
