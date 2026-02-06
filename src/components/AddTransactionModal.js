import React, { useState } from "react";

function AddTransactionModal({ setShowModal }) {
  const [form, setForm] = useState({
    type: "income",
    category: "",
    division: "personal",
    description: "",
    amount: "",
    date: new Date().toISOString().slice(0, 10)
  });

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, amount: parseFloat(form.amount) }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || res.statusText || 'Request failed');
      }
      setShowModal(false);
      window.location.reload(); // refresh to show new transaction
    } catch (error) {
      console.error('Failed to save transaction:', error);
      alert('Failed to save transaction. Is the backend server running?');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Add Transaction</h2>

        <label className="block mb-2">Type</label>
        <select
          className="border p-2 w-full mb-4"
          value={form.type}
          onChange={e => setForm({ ...form, type: e.target.value })}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <label className="block mb-2">Category</label>
        <input
          className="border p-2 w-full mb-4"
          type="text"
          placeholder="e.g. Food, Fuel"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        />

        <label className="block mb-2">Division</label>
        <select
          className="border p-2 w-full mb-4"
          value={form.division}
          onChange={e => setForm({ ...form, division: e.target.value })}
        >
          <option value="personal">Personal</option>
          <option value="office">Office</option>
        </select>

        <label className="block mb-2">Description</label>
        <input
          className="border p-2 w-full mb-4"
          type="text"
          placeholder="Short note"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />

        <label className="block mb-2">Amount</label>
        <input
          className="border p-2 w-full mb-4"
          type="number"
          value={form.amount}
          onChange={e => setForm({ ...form, amount: e.target.value })}
        />

        <button
          className="bg-green-500 text-white px-4 py-2 rounded mr-2"
          onClick={handleSubmit}
        >
          Save
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={() => setShowModal(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default AddTransactionModal;
