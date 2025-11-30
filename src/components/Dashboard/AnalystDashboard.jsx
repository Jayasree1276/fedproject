import React from "react";
import "./Analyst.css";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
} from "chart.js";
import { Bar, Line, Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement
);

export default function AnalystDashboard({ loans }) {
  /* ------------------------------- SUMMARY ------------------------------- */
  const totalCredits = loans.reduce(
    (sum, loan) =>
      sum +
      (loan.transactions
        ? loan.transactions
            .filter((t) => t.type === "credit")
            .reduce((s, t) => s + t.amount, 0)
        : 0),
    0
  );

  const totalDebits = loans.reduce(
    (sum, loan) =>
      sum +
      (loan.transactions
        ? loan.transactions
            .filter((t) => t.type === "debit")
            .reduce((s, t) => s + t.amount, 0)
        : 0),
    0
  );

  const netFlow = totalCredits - totalDebits;

  /* ------------------------------- LOAN ANALYTICS ------------------------------- */
  const acceptedLoans = loans.filter((l) => l.accepted);
  const offeredLoans = loans;

  const totalBorrowed = acceptedLoans.reduce((s, l) => s + l.amount, 0);
  const avgBorrowed =
    acceptedLoans.length > 0 ? (totalBorrowed / acceptedLoans.length).toFixed(2) : 0;

  const topBorrower =
    acceptedLoans.length > 0
      ? acceptedLoans.reduce((max, l) => (l.amount > max.amount ? l : max))
      : null;

  const totalOffered = offeredLoans.reduce((s, l) => s + l.amount, 0);
  const avgOffered =
    offeredLoans.length > 0 ? (totalOffered / offeredLoans.length).toFixed(2) : 0;

  const topLender =
    offeredLoans.length > 0
      ? offeredLoans.reduce((max, l) => (l.amount > max.amount ? l : max))
      : null;

  /* ------------------------------- DAILY TRANSACTIONS ------------------------------- */
  const dailyMap = {};

  loans.forEach((loan) => {
    loan.transactions?.forEach((t) => {
      const day = t.date.split(" ")[0];

      if (!dailyMap[day]) dailyMap[day] = { credit: 0, debit: 0, count: 0 };

      if (t.type === "credit") dailyMap[day].credit += t.amount;
      else dailyMap[day].debit += t.amount;

      dailyMap[day].count += 1;
    });
  });

  const dailyLabels = Object.keys(dailyMap);
  const creditPerDay = dailyLabels.map((d) => dailyMap[d].credit);
  const debitPerDay = dailyLabels.map((d) => dailyMap[d].debit);
  const countPerDay = dailyLabels.map((d) => dailyMap[d].count);

  const dailyLineData = {
    labels: dailyLabels,
    datasets: [
      {
        label: "Credits Per Day",
        data: creditPerDay,
        borderColor: "#7C3AED",
        backgroundColor: "rgba(124,58,237,0.18)",
      },
      {
        label: "Debits Per Day",
        data: debitPerDay,
        borderColor: "#EC4899",
        backgroundColor: "rgba(236,72,153,0.18)",
      },
    ],
  };

  const dailyBarData = {
    labels: dailyLabels,
    datasets: [
      {
        label: "Transactions Per Day",
        data: countPerDay,
        backgroundColor: "#F59E0B",
      },
    ],
  };

  /* ------------------------------- CHART DATA ------------------------------- */
  const barData = {
    labels: loans.map((loan, i) => `Loan ${i + 1}`),
    datasets: [
      {
        label: "Credits",
        data: loans.map((loan) =>
          loan.transactions
            ? loan.transactions.filter((t) => t.type === "credit").reduce((s, t) => s + t.amount, 0)
            : 0
        ),
        backgroundColor: "#A78BFA",
      },
      {
        label: "Debits",
        data: loans.map((loan) =>
          loan.transactions
            ? loan.transactions.filter((t) => t.type === "debit").reduce((s, t) => s + t.amount, 0)
            : 0
        ),
        backgroundColor: "#F472B6",
      },
    ],
  };

  const pieData = {
    labels: loans.map((loan) => loan.borrowerName || loan.lenderName),
    datasets: [
      {
        data: loans.map((loan) => loan.amount),
        backgroundColor: ["#A78BFA", "#F472B6", "#FBBF24", "#34D399"],
      },
    ],
  };

  const chartOptions = {
    maintainAspectRatio: false,
    responsive: true,
  };

  /* ------------------------------- UI ------------------------------- */

  return (
    <div className="analyst-container">
      <h1 className="analyst-title">Financial Analyst Dashboard</h1>

      {/* SUMMARY */}
      <div className="summary-box">
        <h2>Summary Metrics</h2>
        <p><strong>Total Credits:</strong> ${totalCredits}</p>
        <p><strong>Total Debits:</strong> ${totalDebits}</p>
        <p><strong>Net Flow:</strong> ${netFlow}</p>
      </div>

      {/* SMALL CHART GRID */}
      <div className="small-chart-grid">

        <div className="chart-box">
          <h3>Credits vs Debits</h3>
          <div className="chart-square">
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-box">
          <h3>Loan Amount Distribution</h3>
          <div className="chart-square">
            <Pie data={pieData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-box">
          <h3>Credits & Debits Per Day</h3>
          <div className="chart-square">
            <Line data={dailyLineData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-box">
          <h3>Transactions Per Day</h3>
          <div className="chart-square">
            <Bar data={dailyBarData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* LOAN ANALYSIS */}
      <h2 className="section-title">Loan Analysis (Borrowers)</h2>
      <div className="analysis-box">
        <p><strong>Total Loans Taken:</strong> {acceptedLoans.length}</p>
        <p><strong>Total Amount Borrowed:</strong> ${totalBorrowed}</p>
        <p><strong>Avg Loan Amount:</strong> ${avgBorrowed}</p>
        {topBorrower && (
          <p><strong>Top Borrower:</strong> {topBorrower.borrowerName} (${topBorrower.amount})</p>
        )}
      </div>

      <h2 className="section-title">Loan Analysis (Lenders)</h2>
      <div className="analysis-box">
        <p><strong>Total Loans Offered:</strong> {offeredLoans.length}</p>
        <p><strong>Total Amount Offered:</strong> ${totalOffered}</p>
        <p><strong>Avg Offer Size:</strong> ${avgOffered}</p>
        {topLender && (
          <p><strong>Top Lender:</strong> {topLender.lenderName} (${topLender.amount})</p>
        )}
      </div>

      {/* LOAN DETAILS */}
      <h2 className="section-title">Loan Details</h2>

      <div className="loan-grid">
        {loans.map((loan, index) => (
          <div key={index} className="loan-card">
            <h3>
              Loan #{index + 1} — {loan.accepted ? "Accepted" : "Pending"}
            </h3>
            <p><strong>Lender:</strong> {loan.lenderName}</p>
            <p><strong>Borrower:</strong> {loan.borrowerName || "Pending"}</p>
            <p><strong>Amount:</strong> ${loan.amount}</p>
            <p><strong>Months:</strong> {loan.months}</p>
            <p><strong>Interest Rate:</strong> {(loan.interestRate * 100).toFixed(2)}%</p>

            {loan.transactions?.length > 0 ? (
              <ul className="txn-list">
                {loan.transactions.map((txn, i) => (
                  <li key={i}>
                    [{txn.type.toUpperCase()}] ${txn.amount} — {txn.name} ({txn.date})
                  </li>
                ))}
              </ul>
            ) : (
              <p>No transactions yet.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
