import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF4560'];

export default function Dashboard({ transactions }) {
    const { totalBalance, totalIncome, totalExpenses, expenseByCategory } = useMemo(() => {
        let income = 0;
        let expenses = 0;
        const expenseMap = {};

        transactions.forEach(t => {
            const amount = parseFloat(t.amount);
            if (t.type === 'income') {
                income += amount;
            } else {
                expenses += amount;
                if (expenseMap[t.category]) {
                    expenseMap[t.category] += amount;
                } else {
                    expenseMap[t.category] = amount;
                }
            }
        });

        const expenseData = Object.keys(expenseMap).map(key => ({
            name: key,
            value: expenseMap[key]
        }));

        return {
            totalBalance: income - expenses,
            totalIncome: income,
            totalExpenses: expenses,
            expenseByCategory: expenseData
        };
    }, [transactions]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <h3 className="text-gray-500 text-sm font-medium">Total Balance</h3>
                <p className="text-2xl font-bold text-gray-800">${totalBalance.toFixed(2)}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                <h3 className="text-gray-500 text-sm font-medium">Income</h3>
                <p className="text-2xl font-bold text-green-600">+${totalIncome.toFixed(2)}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
                <h3 className="text-gray-500 text-sm font-medium">Expenses</h3>
                <p className="text-2xl font-bold text-red-600">-${totalExpenses.toFixed(2)}</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md md:col-span-3">
                <h3 className="text-gray-700 font-bold mb-4">Expenses by Category</h3>
                <div className="h-64 w-full">
                    {expenseByCategory.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={expenseByCategory}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {expenseByCategory.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-gray-500 text-center py-20">No data to display</p>
                    )}
                </div>
            </div>
        </div>
    );
}
