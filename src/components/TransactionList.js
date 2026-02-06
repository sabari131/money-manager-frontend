import React from "react";

function TransactionList({ transactions }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-2">Transaction History</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Date</th>
            <th className="border px-2 py-1">Type</th>
            <th className="border px-2 py-1">Category</th>
            <th className="border px-2 py-1">Division</th>
            <th className="border px-2 py-1">Description</th>
            <th className="border px-2 py-1">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(t => (
            <tr key={t.id}>
              <td className="border px-2 py-1">{t.date}</td>
              <td className="border px-2 py-1">{t.type}</td>
              <td className="border px-2 py-1">{t.category}</td>
              <td className="border px-2 py-1">{t.division}</td>
              <td className="border px-2 py-1">{t.description}</td>
              <td className="border px-2 py-1">₹{t.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;
