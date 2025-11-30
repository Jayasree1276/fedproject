import React, { useState } from "react";
import "./Lender.css";

export default function LenderDashboard({
  loans,
  setLoans,
  lenderName,
  applications,     // ✔ FIXED: removed = []
  setApplications
}) {
  const [newLoanInputs, setNewLoanInputs] = useState({
    amount: "",
    months: "",
    interestRate: "",
    phone: ""
  });

  const handleCreateLoan = () => {
    const newLoan = {
      lenderName,
      borrowerName: "",
      amount: Number(newLoanInputs.amount) || 0,
      months: Number(newLoanInputs.months) || 0,
      interestRate: (Number(newLoanInputs.interestRate) || 0) / 100,
      accepted: false,
      interest: 0,
      phone: newLoanInputs.phone,
      payments: []
    };

    setLoans((prev) => [...prev, newLoan]);

    setNewLoanInputs({ amount: "", months: "", interestRate: "", phone: "" });
  };

  const offerLoanFromApplication = (index) => {
    const app = applications[index];
    if (!app) return;

    const newLoan = {
      lenderName,
      borrowerName: app.borrowerName,
      amount: Number(app.amount) || 0,
      months: Number(app.months) || 0,
      interestRate: (Number(app.interestRate) || 0) / 100,
      accepted: false,
      interest: 0,
      phone: app.phone,
      payments: []
    };

    setLoans((prev) => [...prev, newLoan]);

    const updatedApps = [...applications];
    updatedApps[index].status = "Offered";
    setApplications(updatedApps);
  };

  return (
    <div className="lender-container">

      <div className="create-loan-box">
        <h2>Create Loan Offer</h2>

        <input
          type="number"
          placeholder="Amount"
          value={newLoanInputs.amount}
          onChange={(e) =>
            setNewLoanInputs({ ...newLoanInputs, amount: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Months"
          value={newLoanInputs.months}
          onChange={(e) =>
            setNewLoanInputs({ ...newLoanInputs, months: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Interest Rate (%)"
          value={newLoanInputs.interestRate}
          onChange={(e) =>
            setNewLoanInputs({ ...newLoanInputs, interestRate: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={newLoanInputs.phone}
          onChange={(e) =>
            setNewLoanInputs({ ...newLoanInputs, phone: e.target.value })
          }
        />

        <button className="create-loan-btn" onClick={handleCreateLoan}>
          + Create Loan
        </button>
      </div>

      <h2>Loan Applications</h2>

      {(!applications || applications.length === 0) && <p>No applications yet.</p>}

      {applications?.map((app, index) => (
        <div key={index} className="loan-card">
          <div className="loan-header">
            Application #{index + 1} — {app.status || "Pending"}
          </div>

          <div className="loan-body">
            <p><strong>Borrower:</strong> {app.borrowerName}</p>
            <p><strong>Amount:</strong> ${app.amount}</p>
            <p><strong>Months:</strong> {app.months}</p>
            <p><strong>Interest:</strong> {app.interestRate}%</p>
            <p><strong>Phone:</strong> {app.phone}</p>

            {app.status !== "Offered" && (
              <button
                className="offer-btn"
                onClick={() => offerLoanFromApplication(index)}
              >
                Offer Loan
              </button>
            )}
          </div>
        </div>
      ))}

      <h2>My Loans</h2>

      {loans.length === 0 && <p>No loans yet.</p>}

      {loans.map((loan, index) => (
        <div key={index} className="loan-card">
          <div className="loan-header">
            Loan #{index + 1} — {loan.accepted ? "Accepted" : "Pending"}
          </div>

          <div className="loan-body">
            <p><strong>Lender:</strong> {loan.lenderName}</p>
            <p><strong>Borrower:</strong> {loan.borrowerName || "Not selected"}</p>
            <p><strong>Amount:</strong> ${loan.amount}</p>
            <p><strong>Months:</strong> {loan.months}</p>
            <p><strong>Interest Rate:</strong> {(loan.interestRate * 100).toFixed(2)}%</p>
            <p><strong>Phone:</strong> {loan.phone || "N/A"}</p>
            <p><strong>Status:</strong> {loan.accepted ? "Accepted" : "Pending"}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
