import { useState } from 'react';
import { Download, Eye, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface FeeRecord {
  id: number;
  semester: string;
  year: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
}

const FeeManagement = () => {
  const [feeRecords] = useState<FeeRecord[]>([
    {
      id: 1,
      semester: 'Fall 2024',
      year: '2024',
      amount: 150000,
      dueDate: '2023-08-15',
      paidDate: '2023-08-10',
      status: 'paid',
    },
    {
      id: 2,
      semester: 'Spring 2024',
      year: '2024',
      amount: 150000,
      dueDate: '2024-01-15',
      paidDate: '2024-01-12',
      status: 'paid',
    },
    {
      id: 3,
      semester: 'Summer 2024',
      year: '2024',
      amount: 75000,
      dueDate: '2024-06-15',
      status: 'pending',
    },
  ]);

  const paymentHistory = [
    { month: 'Jan', paid: 150000 },
    { month: 'Feb', paid: 0 },
    { month: 'Mar', paid: 0 },
    { month: 'Apr', paid: 0 },
    { month: 'May', paid: 0 },
    { month: 'Jun', paid: 75000 },
  ];

  const feeBreakdown = [
    { category: 'Tuition', amount: 100000 },
    { category: 'Library', amount: 5000 },
    { category: 'Lab', amount: 10000 },
    { category: 'Sports', amount: 5000 },
    { category: 'Tech', amount: 5000 },
  ];

  const totalFee = feeRecords.reduce((sum, record) => sum + record.amount, 0);
  const totalPaid = feeRecords
    .filter(record => record.status === 'paid')
    .reduce((sum, record) => sum + record.amount, 0);
  const totalPending = feeRecords
    .filter(record => record.status !== 'paid')
    .reduce((sum, record) => sum + record.amount, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'overdue':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Fee Management</h2>
        <p className="text-gray-500 mt-1">Track and manage your semester fees</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Fees</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">₹{(totalFee / 100000).toFixed(1)}L</p>
            </div>
            <CreditCard size={32} className="text-blue-600 opacity-20" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Amount Paid</p>
              <p className="text-3xl font-bold text-green-600 mt-2">₹{(totalPaid / 100000).toFixed(1)}L</p>
            </div>
            <CheckCircle size={32} className="text-green-600 opacity-20" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Amount Due</p>
              <p className="text-3xl font-bold text-red-600 mt-2">₹{(totalPending / 100000).toFixed(1)}L</p>
            </div>
            <AlertCircle size={32} className="text-red-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment History */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment History</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={paymentHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value: any) => `₹${(value / 100000).toFixed(1)}L`}
              />
              <Line type="monotone" dataKey="paid" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Fee Breakdown */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Breakdown (per semester)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={feeBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value: any) => `₹${(value / 1000).toFixed(0)}K`}
              />
              <Bar dataKey="amount" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Fee Records Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wide">Semester</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Amount</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Due Date</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Paid Date</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Status</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {feeRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900">{record.semester}</p>
                      <p className="text-sm text-gray-500">{record.year}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center font-semibold text-gray-900">
                    ₹{(record.amount / 100000).toFixed(1)}L
                  </td>
                  <td className="px-6 py-4 text-center text-gray-600">{record.dueDate}</td>
                  <td className="px-6 py-4 text-center text-gray-600">{record.paidDate || '-'}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border-2 ${getStatusColor(record.status)}`}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors">
                        <Eye size={16} />
                      </button>
                      {record.status !== 'paid' && (
                        <button className="p-2 hover:bg-green-100 text-green-600 rounded-lg transition-colors">
                          <CreditCard size={16} />
                        </button>
                      )}
                      <button className="p-2 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors">
                        <Download size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Payment Methods</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Credit Card', icon: '💳' },
            { name: 'Debit Card', icon: '🏦' },
            { name: 'Net Banking', icon: '🌐' },
            { name: 'UPI', icon: '📱' },
          ].map((method) => (
            <button
              key={method.name}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-indigo-600 hover:bg-indigo-50 transition-all text-center"
            >
              <div className="text-3xl mb-2">{method.icon}</div>
              <p className="font-semibold text-gray-900">{method.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Important Notice */}
      <div className="bg-yellow-50 rounded-lg shadow-lg p-6 border-l-4 border-yellow-600">
        <h3 className="text-lg font-semibold text-yellow-900 mb-3">Important Notice</h3>
        <ul className="space-y-2 text-yellow-800">
          <li className="flex gap-2">
            <span className="text-yellow-600 font-bold">•</span>
            <span>Please pay your fees before the deadline to avoid late payment charges</span>
          </li>
          <li className="flex gap-2">
            <span className="text-yellow-600 font-bold">•</span>
            <span>Late payment fee: 5% of the total amount</span>
          </li>
          <li className="flex gap-2">
            <span className="text-yellow-600 font-bold">•</span>
            <span>You will receive an email confirmation after payment</span>
          </li>
          <li className="flex gap-2">
            <span className="text-yellow-600 font-bold">•</span>
            <span>Contact finance@campus.edu for any payment issues</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default FeeManagement;
