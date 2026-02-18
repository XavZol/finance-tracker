import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { LayoutDashboard } from 'lucide-react';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/transactions');
      if (!res.ok) throw new Error('Failed to fetch transactions');
      const data = await res.json();
      setTransactions(data.reverse()); // Show newest first
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addTransaction = async (transaction) => {
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction)
      });
      if (!res.ok) throw new Error('Failed to add transaction');
      const newTransaction = await res.json();
      // Optimistic update or refetch
      setTransactions(prev => [newTransaction, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  const updateTransaction = async (transaction) => {
    try {
      // Optimistic update
      setTransactions(prev => prev.map(t => t.id === transaction.id ? transaction : t));
      setEditingTransaction(null);

      const res = await fetch(`/api/transactions/${transaction.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction)
      });
      if (!res.ok) throw new Error('Failed to update transaction');
      // Refetch to be sure or just stick with optimistic
      fetchTransactions();
    } catch (err) {
      setError(err.message);
      fetchTransactions(); // Revert on error
    }
  };

  const deleteTransaction = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;
    try {
      // Optimistic
      setTransactions(prev => prev.filter(t => t.id !== id));

      const res = await fetch(`/api/transactions/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete transaction');
    } catch (err) {
      setError(err.message);
      fetchTransactions(); // Revert
    }
  };

  const handleFormSubmit = (data) => {
    if (editingTransaction) {
      updateTransaction({ ...data, id: editingTransaction.id });
    } else {
      addTransaction(data);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
      <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <LayoutDashboard className="h-8 w-8 text-white mr-3" />
              <span className="text-white text-xl font-bold tracking-wider">FinanceTracker</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            <Dashboard transactions={transactions} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <TransactionForm
                  onSubmit={handleFormSubmit}
                  editingTransaction={editingTransaction}
                  onCancel={() => setEditingTransaction(null)}
                />
              </div>
              <div className="lg:col-span-2">
                <TransactionList
                  transactions={transactions}
                  onEdit={setEditingTransaction}
                  onDelete={deleteTransaction}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
