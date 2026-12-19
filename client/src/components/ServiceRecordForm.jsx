// E:\Frigga Cloud Company\MileWise\client\src\components\ServiceRecordForm.jsx

import { useEffect, useState } from "react";

const getInitialForm = () => ({
  serviceDate: new Date().toISOString().split("T")[0],
  serviceType: "",
  description: "",
  cost: "",
  odometer: "",
  nextServiceDate: "",
  nextServiceOdometer: "",
});

function ServiceRecordForm({
  initialData,
  onSubmit,
  onCancel,
  loading,
}) {
  const [formData, setFormData] = useState(getInitialForm());
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        serviceDate: initialData.serviceDate
          ? new Date(initialData.serviceDate).toISOString().split("T")[0]
          : "",
        serviceType: initialData.serviceType || "",
        description: initialData.description || "",
        cost: initialData.cost ?? "",
        odometer: initialData.odometer ?? "",
        nextServiceDate: initialData.nextServiceDate
          ? new Date(initialData.nextServiceDate).toISOString().split("T")[0]
          : "",
        nextServiceOdometer: initialData.nextServiceOdometer ?? "",
      });
    } else {
      setFormData(getInitialForm());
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

    const serviceDate = formData.serviceDate;
    const serviceType = formData.serviceType.trim();
    const description = formData.description.trim();

    const cost = Number(formData.cost);
    const odometer = Number(formData.odometer);

    const nextOdometer =
      formData.nextServiceOdometer === ""
        ? undefined
        : Number(formData.nextServiceOdometer);

    if (!serviceDate) {
      errors.serviceDate = "Service date is required.";
    } else if (Number.isNaN(Date.parse(serviceDate))) {
      errors.serviceDate = "Please enter a valid service date.";
    } else if (serviceDate > new Date().toISOString().split("T")[0]) {
      errors.serviceDate = "Service date cannot be in the future.";
    }

    if (!serviceType) {
      errors.serviceType = "Service type is required.";
    } else if (serviceType.length > 100) {
      errors.serviceType = "Service type cannot exceed 100 characters.";
    }

    if (formData.cost === "" || !Number.isFinite(cost) || cost < 0) {
      errors.cost = "Enter a valid service cost (0 or greater).";
    }

    if (
      formData.odometer === "" ||
      !Number.isFinite(odometer) ||
      odometer < 0
    ) {
      errors.odometer = "Enter a valid odometer reading (0 or greater).";
    }

    if (
      formData.description.length > 1000
    ) {
      errors.description = "Description cannot exceed 1000 characters.";
    }

    if (formData.nextServiceDate) {
      if (Number.isNaN(Date.parse(formData.nextServiceDate))) {
        errors.nextServiceDate = "Please enter a valid next service date.";
      } else if (formData.nextServiceDate < serviceDate) {
        errors.nextServiceDate =
          "Next service date cannot be before the service date.";
      }
    }

    if (nextOdometer !== undefined) {
      if (!Number.isFinite(nextOdometer) || nextOdometer < 0) {
        errors.nextServiceOdometer =
          "Enter a valid next service odometer reading.";
      } else if (nextOdometer < odometer) {
        errors.nextServiceOdometer =
          "Next service odometer cannot be less than the current reading.";
      }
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
      serviceDate: formData.serviceDate,
      serviceType: formData.serviceType.trim(),
      description: formData.description.trim(),
      cost: Number(formData.cost),
      odometer: Number(formData.odometer),
      nextServiceDate: formData.nextServiceDate || undefined,
      nextServiceOdometer:
        formData.nextServiceOdometer === ""
          ? undefined
          : Number(formData.nextServiceOdometer),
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
            "Unable to save service record. Please try again."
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
        {/* Service Date */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Service Date *
          </label>

          <input
            type="date"
            name="serviceDate"
            value={formData.serviceDate}
            onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}
            className={inputClass("serviceDate")}
            disabled={loading}
          />

          {fieldErrors.serviceDate && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.serviceDate}
            </p>
          )}
        </div>

        {/* Service Type */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Service Type *
          </label>

          <input
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            placeholder="e.g. Regular Service"
            maxLength={100}
            className={inputClass("serviceType")}
            disabled={loading}
          />

          {fieldErrors.serviceType && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.serviceType}
            </p>
          )}
        </div>

        {/* Cost */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Cost (₹) *
          </label>

          <input
            type="number"
            name="cost"
            value={formData.cost}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="e.g. 4500"
            className={inputClass("cost")}
            disabled={loading}
          />

          {fieldErrors.cost && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.cost}
            </p>
          )}
        </div>

        {/* Odometer */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Odometer Reading (KM) *
          </label>

          <input
            type="number"
            name="odometer"
            value={formData.odometer}
            onChange={handleChange}
            min="0"
            step="any"
            placeholder="e.g. 15000"
            className={inputClass("odometer")}
            disabled={loading}
          />

          {fieldErrors.odometer && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.odometer}
            </p>
          )}
        </div>

        {/* Next Service Date */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Next Service Date
          </label>

          <input
            type="date"
            name="nextServiceDate"
            value={formData.nextServiceDate}
            onChange={handleChange}
            min={formData.serviceDate}
            className={inputClass("nextServiceDate")}
            disabled={loading}
          />

          {fieldErrors.nextServiceDate && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.nextServiceDate}
            </p>
          )}
        </div>

        {/* Next Service Odometer */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Next Service Odometer (KM)
          </label>

          <input
            type="number"
            name="nextServiceOdometer"
            value={formData.nextServiceOdometer}
            onChange={handleChange}
            min="0"
            step="any"
            placeholder="e.g. 20000"
            className={inputClass("nextServiceOdometer")}
            disabled={loading}
          />

          {fieldErrors.nextServiceOdometer && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.nextServiceOdometer}
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Description
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          maxLength={1000}
          placeholder="Describe the service or repair performed..."
          className={inputClass("description")}
          disabled={loading}
        />

        {fieldErrors.description && (
          <p className="mt-1 text-xs text-red-600">
            {fieldErrors.description}
          </p>
        )}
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
              ? "Update Record"
              : "Add Service Record"}
        </button>
      </div>
    </form>
  );
}

export default ServiceRecordForm;
