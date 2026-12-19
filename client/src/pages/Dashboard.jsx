// E:/Frigga Cloud Company/MileWise/client/src/pages/Dashboard.jsx


import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  CarFront,
  ClipboardList,
  Wrench,
  ArrowRight,
  Wallet,
  Bell,
  RefreshCw,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { getDashboardData } from "../services/dashboardService";
import AppShell from "../components/AppShell";

function Dashboard() {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDashboardData();
      setDashboard(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const summary = dashboard?.summary || {
    totalVehicles: 0,
    totalServiceRecords: 0,
    totalExpenses: 0,
    activeReminders: 0,
  };

  const features = [
    {
      title: "My Garage",
      description: "Add, view, update and manage your vehicles.",
      icon: CarFront,
      link: "/garage",
    },
    {
      title: "Service History",
      description: "Manage vehicle service and repair records.",
      icon: ClipboardList,
      link: "/service-history",
    },
    {
      title: "Maintenance Tracker",
      description: "Monitor upcoming and overdue vehicle services.",
      icon: Wrench,
      link: "/maintenance",
    },
    {
      title: "Expense Summary",
      description: "View monthly and vehicle-wise expenses.",
      icon: Wallet,
      link: "/expenses",
    },
  ];

  const statistics = [
    {
      title: "Total Vehicles",
      value: summary.totalVehicles,
      icon: CarFront,
      color: "text-blue-700",
      background: "bg-blue-50",
    },
    {
      title: "Service Records",
      value: summary.totalServiceRecords,
      icon: ClipboardList,
      color: "text-purple-700",
      background: "bg-purple-50",
    },
    {
      title: "Total Expenses",
      value: `₹${Number(summary.totalExpenses || 0).toLocaleString("en-IN")}`,
      icon: Wallet,
      color: "text-green-700",
      background: "bg-green-50",
    },
    {
      title: "Active Reminders",
      value: summary.activeReminders,
      icon: Bell,
      color: "text-amber-700",
      background: "bg-amber-50",
    },
  ];

  return (
    <AppShell
      eyebrow="Vehicle Management"
      title="Dashboard"
      actions={
        <button
          type="button"
          onClick={fetchDashboard}
          disabled={loading}
          className="secondary-button"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          <span>{loading ? "Refreshing" : "Refresh"}</span>
        </button>
      }
    >
      <div className="dashboard-page">
        {/* Welcome Section */}
        <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
              Welcome, {user?.name || "User"}!
            </h2>

            <p className="mt-1.5 text-sm text-slate-500">
              Here is what is happening with your vehicles today.
            </p>
          </div>

        </section>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mt-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"
          >
            <p>{error}</p>

            <button
              type="button"
              onClick={fetchDashboard}
              disabled={loading}
              className="w-fit font-bold underline hover:text-red-900 disabled:opacity-50"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div
            className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm"
            role="status"
          >
            <RefreshCw
              size={30}
              className="mx-auto animate-spin text-blue-900"
            />
            <p className="mt-4 font-medium text-slate-600">
              Loading dashboard...
            </p>
          </div>
        ) : (
          <>
            {/* Statistics */}
            <section
              className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
              aria-label="Dashboard statistics"
            >
              {statistics.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-500">
                        {stat.title}
                      </p>

                      <div className={`rounded-xl p-3 ${stat.background}`}>
                        <Icon size={23} className={stat.color} />
                      </div>
                    </div>

                    <h3 className="mt-4 break-words text-2xl font-bold text-slate-900">
                      {stat.value}
                    </h3>
                  </div>
                );
              })}
            </section>

            {/* Monthly Expense Chart */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                  Monthly Maintenance Expenses
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Your vehicle service expenses over the last six months.
                </p>
              </div>

              <div className="mt-4 h-56 w-full sm:h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={dashboard?.monthlyExpenses || []}
                    margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#e2e8f0"
                    />

                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={65}
                    />

                    <Tooltip
                      formatter={(value) => [
                        `₹${Number(value).toLocaleString("en-IN")}`,
                        "Expenses",
                      ]}
                      contentStyle={{
                        borderRadius: "10px",
                        border: "1px solid #e2e8f0",
                      }}
                    />

                    <Bar
                      dataKey="amount"
                      fill="#1e3a8a"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={55}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* Recent Service Records */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                  Recent Service Records
                </h3>

                <Link
                  to="/service-history"
                  className="text-sm font-bold text-blue-900 hover:underline"
                >
                  View all
                </Link>
              </div>

              {dashboard?.recentServices?.length > 0 ? (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[550px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-3 pr-4 font-semibold">Vehicle</th>
                        <th className="py-3 pr-4 font-semibold">Service</th>
                        <th className="py-3 pr-4 font-semibold">Date</th>
                        <th className="py-3 font-semibold">Cost</th>
                      </tr>
                    </thead>

                    <tbody>
                      {dashboard.recentServices.map((record) => (
                        <tr
                          key={record._id}
                          className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                        >
                          <td className="py-4 pr-4 font-semibold text-slate-800">
                            {record.vehicle
                              ? `${record.vehicle.brand} ${record.vehicle.model}`
                              : "Vehicle unavailable"}
                          </td>

                          <td className="py-4 pr-4 text-slate-600">
                            {record.serviceType || "Service"}
                          </td>

                          <td className="py-4 pr-4 text-slate-600">
                            {record.serviceDate
                              ? new Date(
                                  record.serviceDate
                                ).toLocaleDateString("en-IN")
                              : "Date unavailable"}
                          </td>

                          <td className="py-4 font-semibold text-slate-800">
                            ₹
                            {Number(record.cost || 0).toLocaleString("en-IN")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-slate-500">
                  No service records available yet.
                </p>
              )}
            </section>

            {/* My Vehicles */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                  My Vehicles
                </h3>

                <Link
                  to="/garage"
                  className="text-sm font-bold text-blue-900 hover:underline"
                >
                  Manage Garage
                </Link>
              </div>

              {dashboard?.vehicles?.length > 0 ? (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {dashboard.vehicles.map((vehicle) => (
                    <div
                      key={vehicle._id}
                      className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-blue-50 p-3 text-blue-900">
                          <CarFront size={25} />
                        </div>

                        <div className="min-w-0">
                          <h4 className="break-words font-bold text-slate-900">
                            {vehicle.brand} {vehicle.model}
                          </h4>

                          <p className="mt-1 text-sm text-slate-500">
                            {vehicle.registrationNumber}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm text-slate-600">
                        Odometer:{" "}
                        {Number(vehicle.odometer || 0).toLocaleString(
                          "en-IN"
                        )}{" "}
                        km
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <CarFront
                    size={35}
                    className="mx-auto text-slate-300"
                  />

                  <p className="mt-3 text-sm text-slate-500">
                    No vehicles added yet.
                  </p>

                  <Link
                    to="/garage"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-blue-900 hover:underline"
                  >
                    Add your first vehicle
                    <ArrowRight size={16} />
                  </Link>
                </div>
              )}
            </section>

            {/* Quick Access */}
            <section className="mt-8">
              <h3 className="text-xl font-bold text-slate-900">
                Quick Access
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Easily access all your vehicle management features.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <Link
                      key={feature.title}
                      to={feature.link}
                      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-900 transition group-hover:bg-blue-100">
                        <Icon size={26} />
                      </div>

                      <h4 className="mt-5 text-lg font-bold text-slate-900">
                        {feature.title}
                      </h4>

                      <p className="mt-2 min-h-10 text-sm leading-relaxed text-slate-500">
                        {feature.description}
                      </p>

                      <div className="mt-5 flex items-center gap-2 text-sm font-bold text-blue-900">
                        Open feature
                        <ArrowRight
                          size={17}
                          className="transition group-hover:translate-x-1"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </AppShell>
  );
}

export default Dashboard;
