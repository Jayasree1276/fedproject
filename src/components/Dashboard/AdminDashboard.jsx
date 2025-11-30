import React, { useState } from "react";
import "./AdminDashboard.css";

export default function AdminDashboard({
  loans,
  setLoans,
  applications,
  setApplications,
}) {
  const [activeTab, setActiveTab] = useState("loans");

  // ============================
  // DELETE LOAN
  // ============================
  const deleteLoan = (index) => {
    const updated = loans.filter((_, i) => i !== index);
    setLoans(updated);
  };

  // ============================
  // DELETE APPLICATION
  // ============================
  const deleteApplication = (index) => {
    const updatedApps = applications.filter((_, i) => i !== index);
    setApplications(updatedApps);
  };

  // ============================
  // DELETE TRANSACTION
  // ============================
  const deleteTransaction = (loanIndex, txnIndex) => {
    const updatedLoans = [...loans];
    updatedLoans[loanIndex].transactions.splice(txnIndex, 1);
    setLoans(updatedLoans);
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">🛠 Admin Dashboard</h1>

      {/* TABS */}
      <div className="tabs">
        <button
          className={activeTab === "loans" ? "active" : ""}
          onClick={() => setActiveTab("loans")}
        >
          All Loans
        </button>

        <button
          className={activeTab === "applications" ? "active" : ""}
          onClick={() => setActiveTab("applications")}
        >
          Loan Applications
        </button>

        <button
          className={activeTab === "lenderLoans" ? "active" : ""}
          onClick={() => setActiveTab("lenderLoans")}
        >
          Lender Created Loans
        </button>

        <button
          className={activeTab === "transactions" ? "active" : ""}
          onClick={() => setActiveTab("transactions")}
        >
          All Transactions
        </button>
      </div>

      {/* ============================
          TAB 1: ALL LOANS
      ============================ */}
      {activeTab === "loans" && (
        <div>
          <h2>All Loans</h2>

          {loans.length === 0 && <p className="empty">No loans yet.</p>}

          {loans.map((loan, index) => (
            <div key={index} className="admin-card">
              <h3>
                Loan #{index + 1}
              </h3>

              <p><strong>Lender:</strong> {loan.lenderName}</p>
              <p><strong>Borrower:</strong> {loan.borrowerName || "None"}</p>
              <p><strong>Amount:</strong> ${loan.amount}</p>
              <p><strong>Interest Rate:</strong> {(loan.interestRate * 100).toFixed(2)}%</p>

              <div className="action-row">
                <button className="btn-delete" onClick={() => deleteLoan(index)}>
                  Delete Loan
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ============================
          TAB 2: APPLICATIONS
      ============================ */}
      {activeTab === "applications" && (
        <div>
          <h2>Borrower Loan Applications</h2>

          {applications.length === 0 && <p className="empty">No applications submitted.</p>}

          {applications.map((app, index) => (
            <div key={index} className="admin-card">
              <h3>Application #{index + 1}</h3>

              <p><strong>Borrower:</strong> {app.borrowerName}</p>
              <p><strong>Amount:</strong> ${app.amount}</p>
              <p><strong>Months:</strong> {app.months}</p>
              <p><strong>Interest:</strong> {app.interestRate}%</p>
              <p><strong>Status:</strong> {app.status}</p>

              <div className="action-row">
                <button className="btn-delete" onClick={() => deleteApplication(index)}>
                  Delete Application
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ============================
          TAB 3: LENDER CREATED LOANS
      ============================ */}
      {activeTab === "lenderLoans" && (
        <div>
          <h2>Lender Created Loans</h2>

          {loans.length === 0 && <p className="empty">No lender-created loans found.</p>}

          {loans.map((loan, index) => (
            <div key={index} className="admin-card">
              <h3>Lender Loan #{index + 1}</h3>
              <p><strong>Lender:</strong> {loan.lenderName}</p>
              <p><strong>Amount:</strong> ${loan.amount}</p>
              <p><strong>Borrower:</strong> {loan.borrowerName || "None"}</p>
            </div>
          ))}
        </div>
      )}

      {/* ============================
          TAB 4: ALL TRANSACTIONS
      ============================ */}
      {activeTab === "transactions" && (
        <div>
          <h2>All Transactions</h2>

          {loans.map((loan, loanIndex) => (
            <div key={loanIndex} className="admin-card">
              <h3>Loan #{loanIndex + 1}</h3>

              {loan.transactions?.length === 0 && (
                <p className="empty">No transactions for this loan.</p>
              )}

              {loan.transactions?.map((txn, txnIndex) => (
                <div key={txnIndex} className="txn-row">
                  <span>
                    <strong>{txn.type.toUpperCase()}</strong> — ${txn.amount}
                  </span>

                  <button
                    className="btn-delete-small"
                    onClick={() => deleteTransaction(loanIndex, txnIndex)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
