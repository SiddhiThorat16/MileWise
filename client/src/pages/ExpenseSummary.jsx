// E:/Frigga Cloud Company/MileWise/client/src/pages/ExpenseSummary.jsx

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CarFront,
  Receipt,
  TrendingUp,
  RefreshCw,
  Wallet,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { getExpenseSummary } from "../services/expenseService";
import AppShell from "../components/AppShell";

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

function ExpenseSummary() {
  const [expenseData, setExpenseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadExpenses = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getExpenseSummary();

      if (data.success) {
        setExpenseData(data);
      } else {
        setError(data.message || "Unable to load expenses.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load expense summary. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600 font-medium">
          Loading expense summary...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-blue-700 mb-6"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>

          <div className="bg-white rounded-2xl border border-red-200 p-6">
            <p className="text-red-600 font-medium">{error}</p>

            <button
              onClick={loadExpenses}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const summary = expenseData?.summary || {};
  const monthlyExpenses = expenseData?.monthlyExpenses || [];
  const vehicleExpenses = expenseData?.vehicleExpenses || [];

  return (
    <AppShell
      eyebrow="Financial Overview"
      title="Expense Summary"
      actions={
        <button onClick={loadExpenses} className="secondary-button">
          <RefreshCw size={16} />
          <span>Refresh</span>
        </button>
      }
    >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-700 mb-3"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold text-slate-900">
              Expense Summary
            </h1>

            <p className="text-slate-500 mt-2">
              Track your vehicle maintenance and service expenses.
            </p>
          </div>

        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Expenses</p>
                <h2 className="text-2xl font-bold text-slate-900 mt-2">
                  {formatCurrency(summary.totalExpenses)}
                </h2>
              </div>

              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Wallet size={24} />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">
              All recorded service expenses
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Vehicles</p>
                <h2 className="text-2xl font-bold text-slate-900 mt-2">
                  {summary.totalVehicles || 0}
                </h2>
              </div>

              <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
                <CarFront size={24} />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">
              Vehicles in your garage
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Service Records</p>
                <h2 className="text-2xl font-bold text-slate-900 mt-2">
                  {summary.totalServiceRecords || 0}
                </h2>
              </div>

              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <Receipt size={24} />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">
              Recorded maintenance and repairs
            </p>
          </div>
        </div>

        {/* Monthly Expense Chart */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
              <TrendingUp size={21} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Monthly Expenses
              </h2>
              <p className="text-sm text-slate-500">
                Your service expenses over the last 6 months
              </p>
            </div>
          </div>

          {monthlyExpenses.length === 0 ? (
            <p className="text-center text-slate-500 py-12">
              No monthly expense data available.
            </p>
          ) : (
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlyExpenses}
                  margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />

                  <XAxis
                    dataKey="label"
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />

                  <YAxis
                    tickFormatter={(value) =>
                      `₹${Number(value).toLocaleString("en-IN")}`
                    }
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    width={85}
                  />

                  <Tooltip
                    formatter={(value) => [
                      formatCurrency(value),
                      "Expenses",
                    ]}
                  />

                  <Bar
                    dataKey="amount"
                    name="Expenses"
                    fill="#2563eb"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={55}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        {/* Vehicle-wise Expense Chart */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-purple-50 p-2 text-purple-700">
              <CarFront size={21} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Vehicle-wise Expenses
              </h2>
              <p className="text-sm text-slate-500">
                Compare total service expenses for each vehicle
              </p>
            </div>
          </div>

          {vehicleExpenses.length === 0 ? (
            <p className="text-center text-slate-500 py-12">
              Add a vehicle to view vehicle-wise expenses.
            </p>
          ) : (
            <>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={vehicleExpenses}
                    margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />

                    <XAxis
                      dataKey="registrationNumber"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                    />

                    <YAxis
                      tickFormatter={(value) =>
                        `₹${Number(value).toLocaleString("en-IN")}`
                      }
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      width={85}
                    />

                    <Tooltip
                      formatter={(value) => [
                        formatCurrency(value),
                        "Total Expenses",
                      ]}
                      labelFormatter={(label) => `Vehicle: ${label}`}
                    />

                    <Bar
                      dataKey="totalExpense"
                      name="Total Expenses"
                      fill="#7c3aed"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={65}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Vehicle Expense Details */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Vehicle</th>
                      <th className="px-4 py-3 font-medium">Registration</th>
                      <th className="px-4 py-3 font-medium">Services</th>
                      <th className="px-4 py-3 font-medium text-right">
                        Total Expense
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {vehicleExpenses.map((vehicle) => (
                      <tr key={vehicle.vehicleId}>
                        <td className="px-4 py-4 font-medium text-slate-800">
                          {vehicle.vehicleName}
                        </td>

                        <td className="px-4 py-4 text-slate-600">
                          {vehicle.registrationNumber}
                        </td>

                        <td className="px-4 py-4 text-slate-600">
                          {vehicle.serviceCount}
                        </td>

                        <td className="px-4 py-4 text-right font-semibold text-slate-900">
                          {formatCurrency(vehicle.totalExpense)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>

        {/* Helpful Note */}
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm text-blue-800">
            Expense summaries are calculated from the service records you have
            added in MileWise. Add or update a service record to keep these
            figures up to date.
          </p>
        </div>
    </AppShell>
  );
}

export default ExpenseSummary;