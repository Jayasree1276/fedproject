import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import SignIn from "./components/Auth/SignIn";
import SignUp from "./components/Auth/SignUp";

import AdminDashboard from "./components/Dashboard/AdminDashboard";
import LenderDashboard from "./components/Dashboard/LenderDashboard";
import BorrowerDashboard from "./components/Dashboard/BorrowerDashboard";
import AnalystDashboard from "./components/Dashboard/AnalystDashboard";

import ProtectedRoute from "./components/ProtectedRoute";
import NotAuthorized from "./components/NotAuthorized";

export default function App() {
  const [showSignUp, setShowSignUp] = useState(false);

  // ============================================
  // SHARED LOANS STATE
  // ============================================
  const [loans, setLoans] = useState([
    {
      lenderName: "Lender1",
      amount: 100000,
      accepted: false,
      borrowerName: "",
      months: 0,
      interestRate: 0,
      interest: 0,
      phone: "1234567890",
      payments: [],
      transactions: [
        {
          type: "credit",
          name: "Alice",
          amount: 5000,
          phone: "9876543210",
          accountNo: "ACC12345",
          date: "2025-11-29",
        },
      ],
    },
  ]);

  // ============================================
  // SHARED APPLICATIONS STATE (IMPORTANT)
  // ============================================
  const [applications, setApplications] = useState([]);

  return (
    <BrowserRouter>
      <Routes>

        {/* ========================== LOGIN PAGE ========================== */}
        <Route
          path="/"
          element={
            <div className="container">
              <div className="left-section">
                <h1 className="bank-title">BlueWave Bank</h1>
                <p className="bank-subtitle">Secure. Smart. Seamless Banking.</p>
              </div>

              <div className="right-section">
                {showSignUp ? (
                  <SignUp toggle={() => setShowSignUp(false)} />
                ) : (
                  <SignIn toggle={() => setShowSignUp(true)} />
                )}
              </div>
            </div>
          }
        />

        {/* ========================== ADMIN ========================== */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminDashboard
                loans={loans}
                setLoans={setLoans}
                applications={applications}         // ✅ FIXED
                setApplications={setApplications}   // ✅ FIXED
              />
            </ProtectedRoute>
          }
        />

        {/* ========================== LENDER ========================== */}
        <Route
          path="/lender"
          element={
            <ProtectedRoute allowedRoles={["Lender"]}>
              <LenderDashboard
                lenderName="John Doe"
                loans={loans}
                setLoans={setLoans}
                applications={applications}         // shared
                setApplications={setApplications}   // shared
              />
            </ProtectedRoute>
          }
        />

        {/* ========================== BORROWER ========================== */}
        <Route
          path="/borrower"
          element={
            <ProtectedRoute allowedRoles={["Borrower"]}>
              <BorrowerDashboard
                loans={loans}
                setLoans={setLoans}
                borrowerName="Borrower1"            // you can make this dynamic later
                applications={applications}         // shared
                setApplications={setApplications}   // shared
              />
            </ProtectedRoute>
          }
        />

        {/* ========================== ANALYST ========================== */}
        <Route
          path="/analyst"
          element={
            <ProtectedRoute allowedRoles={["Financial Analyst"]}>
              <AnalystDashboard loans={loans} setLoans={setLoans} />
            </ProtectedRoute>
          }
        />

        {/* ========================== FALLBACK ========================== */}
        <Route path="/not-authorized" element={<NotAuthorized />} />

      </Routes>
    </BrowserRouter>
  );
}
