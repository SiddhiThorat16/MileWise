// E:\Frigga Cloud Company\MileWise\client\src\components\ServiceRecordCard.jsx


import {
  CalendarDays,
  Gauge,
  IndianRupee,
  Pencil,
  Trash2,
  Wrench,
} from "lucide-react";

function formatDate(date) {
  if (!date) return "Not scheduled";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function ServiceRecordCard({ record, onEdit, onDelete }) {
  return (
    <div className="premium-card rounded-2xl p-6 transition hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
          <Wrench size={25} />
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {formatDate(record.serviceDate)}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900">
        {record.serviceType}
      </h3>

      <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
        {record.description || "No description provided."}
      </p>

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 text-slate-500">
            <IndianRupee size={16} />
            Service Cost
          </span>
          <span className="font-semibold text-slate-900">
            ₹{Number(record.cost).toLocaleString("en-IN")}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 text-slate-500">
            <Gauge size={16} />
            Odometer
          </span>
          <span className="font-medium text-slate-800">
            {Number(record.odometer).toLocaleString("en-IN")} km
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 text-slate-500">
            <CalendarDays size={16} />
            Next Service
          </span>
          <span className="font-medium text-slate-800">
            {formatDate(record.nextServiceDate)}
          </span>
        </div>

        {record.nextServiceOdometer !== undefined &&
          record.nextServiceOdometer !== null && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Next service at</span>
              <span className="font-medium text-slate-800">
                {Number(record.nextServiceOdometer).toLocaleString("en-IN")} km
              </span>
            </div>
          )}
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => onEdit(record)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-blue-200 py-2.5 text-sm font-semibold text-blue-900 hover:bg-blue-50"
        >
          <Pencil size={16} />
          Edit
        </button>

        <button
          onClick={() => onDelete(record)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}

export default ServiceRecordCard;
