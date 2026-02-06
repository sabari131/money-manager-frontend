import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import TransactionList from "./components/TransactionList";
import AddTransactionModal from "./components/AddTransactionModal";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/transactions")
      .then(res => res.json())
      .then(data => setTransactions(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600">Money Manager</h1>

      <button 
        className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
        onClick={() => setShowModal(true)}
      >
        Add Transaction
      </button>
      <Dashboard transactions={transactions} />
      <TransactionList transactions={transactions} />
      {showModal && <AddTransactionModal setShowModal={setShowModal} />}
    </div>
  );
}

export default App;
