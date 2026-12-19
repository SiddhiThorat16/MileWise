// E:\Frigga Cloud Company\MileWise\client\src\components\VehicleCard.jsx

import { CarFront, Fuel, Gauge, Pencil, Trash2 } from "lucide-react";

function VehicleCard({ vehicle, onEdit, onDelete }) {
  return (
    <div className="premium-card rounded-2xl p-6 transition hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
          <CarFront size={27} />
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">
          {vehicle.year}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900">
        {vehicle.brand} {vehicle.model}
      </h3>

      <p className="mt-1 text-sm font-medium tracking-wide text-slate-500">
        {vehicle.registrationNumber}
      </p>

      <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 text-slate-500">
            <Fuel size={17} />
            Fuel Type
          </span>
          <span className="font-medium text-slate-800">
            {vehicle.fuelType}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 text-slate-500">
            <Gauge size={17} />
            Odometer
          </span>
          <span className="font-medium text-slate-800">
            {Number(vehicle.odometer).toLocaleString("en-IN")} km
          </span>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => onEdit(vehicle)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-blue-200 py-2.5 text-sm font-semibold text-blue-900 hover:bg-blue-50"
        >
          <Pencil size={16} />
          Edit
        </button>

        <button
          onClick={() => onDelete(vehicle)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}

export default VehicleCard;
