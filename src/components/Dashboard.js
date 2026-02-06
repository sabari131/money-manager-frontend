import React from "react";

function Dashboard({ transactions }) {
  // Calculate totals
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="mt-6 p-4 bg-gray-100 rounded">
      <h2 className="text-xl font-semibold mb-2">Dashboard</h2>
      <p className="text-green-600">Total Income: ₹{income}</p>
      <p className="text-red-600">Total Expense: ₹{expense}</p>
      <p className="font-bold">Balance: ₹{income - expense}</p>
    </div>
  );
}

export default Dashboard;
