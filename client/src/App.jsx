// E:/Frigga Cloud Company/MileWise/client/src/App.jsx

import { Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Garage from "./pages/Garage";
import ServiceHistory from "./pages/ServiceHistory";
import Maintenance from "./pages/Maintenance";
import ExpenseSummary from "./pages/ExpenseSummary";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/garage" element={<Garage />} />
          <Route path="/service-history" element={<ServiceHistory />} />
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/expenses" element={<ExpenseSummary />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
