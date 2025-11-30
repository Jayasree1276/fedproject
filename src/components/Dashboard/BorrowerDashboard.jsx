import React, { useState } from "react";
import "./Borrower.css";

export default function BorrowerDashboard({
  loans,
  setLoans,
  borrowerName,
  applications,
  setApplications
}) {
  const [txnForm, setTxnForm] = useState({
    type: "credit",
    name: "",
    amount: "",
    phone: "",
    accountNo: "",
  });

  const [history, setHistory] = useState([]);

  const [applicationForm, setApplicationForm] = useState({
    amount: "",
    months: "",
    interestRate: "",
    phone: "",
  });

  // ============================
  // APPLY FOR LOAN
  // ============================
  const submitApplication = (e) => {
    e.preventDefault();
    if (
      !applicationForm.amount ||
      !applicationForm.months ||
      !applicationForm.interestRate ||
      !applicationForm.phone
    ) {
      alert("Please fill all fields.");
      return;
    }

    const newApp = {
      borrowerName,
      amount: Number(applicationForm.amount),
      months: Number(applicationForm.months),
      interestRate: Number(applicationForm.interestRate),
      phone: applicationForm.phone,
      status: "Pending",
      date: new Date().toLocaleString(),
    };

    setApplications((prev) => [...prev, newApp]);

    setHistory((prev) => [
      ...prev,
      {
        action: "Loan Application",
        amount: newApp.amount,
        months: newApp.months,
        interestRate: newApp.interestRate.toFixed(2) + "%",
        phone: newApp.phone,
        date: newApp.date,
      },
    ]);

    setApplicationForm({
      amount: "",
      months: "",
      interestRate: "",
      phone: "",
    });

    alert("Loan application submitted!");
  };

  // ============================
  // ACCEPT LOAN OFFER
  // ============================
  const acceptLoan = (index) => {
    const updatedLoans = [...loans];
    updatedLoans[index].accepted = true;
    updatedLoans[index].borrowerName = borrowerName;
    updatedLoans[index].interest =
      updatedLoans[index].amount * updatedLoans[index].interestRate;
    setLoans(updatedLoans);

    setHistory((prev) => [
      ...prev,
      {
        action: "Loan Accepted",
        loanId: index + 1,
        lender: updatedLoans[index].lenderName,
        amount: updatedLoans[index].amount,
        months: updatedLoans[index].months,
        interestRate:
          (updatedLoans[index].interestRate * 100).toFixed(2) + "%",
        date: new Date().toLocaleString(),
      },
    ]);
  };

  // Transaction form control
  const handleChange = (e) => {
    setTxnForm({
      ...txnForm,
      [e.target.name]: e.target.value,
    });
  };

  const submitTransaction = (e) => {
    e.preventDefault();
    const amountNum = Number(txnForm.amount);
    if (
      !txnForm.name ||
      !txnForm.phone ||
      !txnForm.accountNo ||
      !amountNum ||
      isNaN(amountNum)
    ) {
      alert("Please fill all fields with valid values.");
      return;
    }

    const record = {
      action: txnForm.type === "credit" ? "Credit" : "Debit",
      name: txnForm.name.trim(),
      amount: amountNum,
      phone: txnForm.phone.trim(),
      accountNo: txnForm.accountNo.trim(),
      date: new Date().toLocaleString(),
    };

    setHistory((prev) => [...prev, record]);
    setTxnForm({
      type: "credit",
      name: "",
      amount: "",
      phone: "",
      accountNo: "",
    });
  };

  return (
    <div className="dashboard-container">
      <h1 className="borrower-title">💳 Borrower Dashboard</h1>

      {/* ============================== */}
      {/*  APPLY FOR LOAN */}
      {/* ============================== */}
      <section>
        <h3>Apply for a Loan</h3>
        <form onSubmit={submitApplication}>
          <input
            type="number"
            placeholder="Amount"
            value={applicationForm.amount}
            onChange={(e) =>
              setApplicationForm({
                ...applicationForm,
                amount: e.target.value,
              })
            }
            className="input"
          />

          <input
            type="number"
            placeholder="Months"
            value={applicationForm.months}
            onChange={(e) =>
              setApplicationForm({
                ...applicationForm,
                months: e.target.value,
              })
            }
            className="input"
          />

          <input
            type="number"
            step="0.01"
            placeholder="Interest Rate (%)"
            value={applicationForm.interestRate}
            onChange={(e) =>
              setApplicationForm({
                ...applicationForm,
                interestRate: e.target.value,
              })
            }
            className="input"
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={applicationForm.phone}
            onChange={(e) =>
              setApplicationForm({
                ...applicationForm,
                phone: e.target.value,
              })
            }
            className="input"
          />

          <button className="button" type="submit">
            📨 Submit Application
          </button>
        </form>
      </section>

      {/* ====================================== */}
      {/*  NEW: APPLICATION STATUS SECTION */}
      {/* ====================================== */}
      <section>
        <h3>Your Applications</h3>

        {applications.filter((a) => a.borrowerName === borrowerName).length ===
        0 ? (
          <p>No applications submitted yet.</p>
        ) : (
          applications
            .filter((app) => app.borrowerName === borrowerName)
            .map((app, index) => (
              <div key={index} className="card">
                <div className="card-header">
                  Application #{index + 1}
                </div>

                <div className="card-body">
                  <p>
                    <strong>Amount:</strong> ${app.amount}
                  </p>
                  <p>
                    <strong>Months:</strong> {app.months}
                  </p>
                  <p>
                    <strong>Interest Rate:</strong> {app.interestRate}%
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      style={{
                        color:
                          app.status === "Offered" ? "green" : "orange",
                        fontWeight: "700",
                      }}
                    >
                      {app.status}
                    </span>
                  </p>
                </div>
              </div>
            ))
        )}
      </section>

      {/* LOAN OFFERS */}
      <section>
        <h3>Loans Offered</h3>
        {loans.length === 0 ? (
          <p>No loans available yet.</p>
        ) : (
          loans.map((loan, index) => (
            <div key={index} className="card">
              <div className="card-header">
                Loan #{index + 1} —{" "}
                {loan.accepted ? "Accepted ✅" : "Pending"}
              </div>

              <div className="card-body">
                <p>
                  <strong>Lender:</strong> {loan.lenderName}
                </p>
                <p>
                  <strong>Amount:</strong> ${loan.amount}
                </p>
                <p>
                  <strong>Months:</strong> {loan.months}
                </p>
                <p>
                  <strong>Interest Rate:</strong>{" "}
                  {(loan.interestRate * 100).toFixed(2)}%
                </p>
                <p>
                  <strong>Phone:</strong> {loan.phone}
                </p>

                {!loan.accepted && (
                  <button
                    className="button"
                    onClick={() => acceptLoan(index)}
                  >
                    ✅ Accept Loan
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </section>

      {/* TRANSACTIONS */}
      <section>
        <h3>Credit / Debit Transactions</h3>
        <form onSubmit={submitTransaction}>
          <label>
            <input
              type="radio"
              name="type"
              value="credit"
              checked={txnForm.type === "credit"}
              onChange={handleChange}
            />{" "}
            Credit
          </label>

          <label>
            <input
              type="radio"
              name="type"
              value="debit"
              checked={txnForm.type === "debit"}
              onChange={handleChange}
            />{" "}
            Debit
          </label>

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={txnForm.name}
            onChange={handleChange}
            className="input"
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={txnForm.amount}
            onChange={handleChange}
            className="input"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={txnForm.phone}
            onChange={handleChange}
            className="input"
          />

          <input
            type="text"
            name="accountNo"
            placeholder="Account Number"
            value={txnForm.accountNo}
            onChange={handleChange}
            className="input"
          />

          <button className="button" type="submit">
            {txnForm.type === "credit"
              ? "💰 Credit Amount"
              : "📉 Debit Amount"}
          </button>
        </form>
      </section>

      {/* HISTORY */}
      <section>
        <h3>📜 Borrower Transaction History</h3>

        {history.length === 0 ? (
          <p>No actions recorded yet.</p>
        ) : (
          <ul className="history-list">
            {history.map((h, i) => (
              <li key={i}>
                <strong>{h.action}</strong>{" "}
                {h.action === "Loan Application"
                  ? `Applied for $${h.amount} over ${h.months} months at ${h.interestRate} (Phone: ${h.phone})`
                  : h.action === "Loan Accepted"
                  ? `Loan #${h.loanId} from ${h.lender}, Amount: $${h.amount}, Months: ${h.months}, Rate: ${h.interestRate}`
                  : `${h.action} of $${h.amount} by ${h.name} (Phone: ${h.phone}, Acc: ${h.accountNo})`}{" "}
                on {h.date}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
