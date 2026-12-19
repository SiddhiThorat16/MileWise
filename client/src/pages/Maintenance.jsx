// E:/Frigga Cloud Company/MileWise/client/src/pages/Maintenance.jsx

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Gauge,
  CarFront,
  RefreshCw,
  Wrench,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react";

import { getMaintenance } from "../services/maintenanceService";
import AppShell from "../components/AppShell";

function Maintenance() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMaintenance = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMaintenance();
      setItems(data.maintenanceItems || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load maintenance information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaintenance();
  }, []);

  const overdueCount = items.filter(
    (item) => item.status === "Overdue"
  ).length;

  const upcomingCount = items.filter(
    (item) => item.status === "Upcoming"
  ).length;

  const scheduledCount = items.filter(
    (item) => item.status === "Scheduled"
  ).length;

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    if (status === "Overdue") {
      return "bg-red-100 text-red-700";
    }

    if (status === "Upcoming") {
      return "bg-amber-100 text-amber-700";
    }

    return "bg-green-100 text-green-700";
  };

  const getStatusIcon = (status) => {
    if (status === "Overdue") return <AlertTriangle size={16} />;
    if (status === "Upcoming") return <Clock size={16} />;
    return <CheckCircle size={16} />;
  };

  return (
    <AppShell
      eyebrow="Vehicle Care"
      title="Maintenance Tracker"
      actions={
        <button
          onClick={fetchMaintenance}
          disabled={loading}
          className="secondary-button"
        >
          <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          <span>{loading ? "Refreshing" : "Refresh"}</span>
        </button>
      }
    >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-800">
              Vehicle Care
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Maintenance Overview
            </h2>

            <p className="mt-2 text-slate-600">
              Monitor your upcoming and overdue vehicle services.
            </p>
          </div>

        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="font-medium text-slate-600">Overdue</p>
              <AlertTriangle className="text-red-600" size={24} />
            </div>
            <h3 className="mt-3 text-3xl font-bold text-red-600">
              {overdueCount}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Services requiring attention
            </p>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="font-medium text-slate-600">Upcoming</p>
              <Clock className="text-amber-600" size={24} />
            </div>
            <h3 className="mt-3 text-3xl font-bold text-amber-600">
              {upcomingCount}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Services due soon
            </p>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="font-medium text-slate-600">Scheduled</p>
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <h3 className="mt-3 text-3xl font-bold text-green-600">
              {scheduledCount}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Future scheduled services
            </p>
          </div>
        </div>

        <section className="mt-10">
          <h3 className="text-xl font-bold text-slate-900">
            Service Schedule
          </h3>

          {loading ? (
            <div className="mt-6 rounded-xl bg-white p-10 text-center text-slate-500 shadow-sm">
              Loading maintenance information...
            </div>
          ) : error ? (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
              {error}
              <button
                onClick={fetchMaintenance}
                className="ml-3 font-semibold underline"
              >
                Try again
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <Wrench size={40} className="mx-auto text-slate-400" />

              <h4 className="mt-4 text-lg font-bold text-slate-800">
                No maintenance schedules found
              </h4>

              <p className="mt-2 text-slate-500">
                Add a next service date or kilometre reading in Service
                History to see maintenance reminders here.
              </p>

              <Link
                to="/service-history"
                className="mt-5 inline-block rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white hover:bg-blue-900"
              >
                Go to Service History
              </Link>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <CarFront size={22} className="text-blue-900" />
                        <h4 className="text-lg font-bold text-slate-900">
                          {item.vehicleName}
                        </h4>
                      </div>

                      <p className="mt-1 text-sm text-slate-500">
                        {item.registrationNumber}
                      </p>
                    </div>

                    <span
                      className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {getStatusIcon(item.status)}
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="font-semibold text-slate-800">
                      {item.serviceType}
                    </p>

                    <div className="mt-4 space-y-3 text-sm text-slate-600">
                      <div className="flex items-center gap-3">
                        <CalendarDays size={18} className="text-blue-800" />
                        <span>
                          Next service: {formatDate(item.nextServiceDate)}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Gauge size={18} className="text-blue-800" />
                        <span>
                          Current odometer:{" "}
                          {item.currentOdometer.toLocaleString("en-IN")} km
                        </span>
                      </div>

                      {item.nextServiceOdometer !== null && (
                        <div className="flex items-center gap-3">
                          <Wrench size={18} className="text-blue-800" />
                          <span>
                            Next service at:{" "}
                            {item.nextServiceOdometer.toLocaleString("en-IN")} km
                          </span>
                        </div>
                      )}

                      {item.remainingKilometres !== null && (
                        <p className="rounded-lg bg-slate-50 p-3 font-medium text-slate-700">
                          {item.remainingKilometres === 0
                            ? "Service kilometre limit reached"
                            : `${item.remainingKilometres.toLocaleString(
                                "en-IN"
                              )} km remaining`}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
    </AppShell>
  );
}

export default Maintenance;
