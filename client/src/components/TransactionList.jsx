import React from 'react';
import { Edit2, Trash2, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

export default function TransactionList({ transactions, onEdit, onDelete }) {
    return (
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Recent Transactions</h3>
            </div>
            <ul className="divide-y divide-gray-200">
                {transactions.length === 0 ? (
                    <li className="px-6 py-4 text-center text-gray-500">No transactions found.</li>
                ) : (
                    transactions.map((transaction) => (
                        <li key={transaction.id} className="px-6 py-4 hover:bg-gray-50 transition-colors duration-150">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <div className={`p-2 rounded-full ${transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'} mr-4`}>
                                        {transaction.type === 'income' ? (
                                            <ArrowUpCircle className="h-6 w-6 text-green-600" />
                                        ) : (
                                            <ArrowDownCircle className="h-6 w-6 text-red-600" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{transaction.description}</p>
                                        <p className="text-sm text-gray-500">{transaction.category} • {new Date(transaction.date || transaction.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <span className={`text-sm font-bold mr-4 ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                        {transaction.type === 'income' ? '+' : '-'}${parseFloat(transaction.amount).toFixed(2)}
                                    </span>
                                    <button
                                        onClick={() => onEdit(transaction)}
                                        className="p-1 text-gray-400 hover:text-indigo-600 transition-colors"
                                    >
                                        <Edit2 className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => onDelete(transaction.id)}
                                        className="p-1 text-gray-400 hover:text-red-600 transition-colors ml-2"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}
