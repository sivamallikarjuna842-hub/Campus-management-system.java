import { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Camera, Download, AlertCircle, CheckCircle } from 'lucide-react';

interface AttendanceRecord {
  date: string;
  status: 'present' | 'absent' | 'late';
  subject: string;
}

const AttendanceTracking = () => {
  const [attendanceRecords] = useState<AttendanceRecord[]>([
    { date: '2024-01-08', status: 'present', subject: 'Data Structures' },
    { date: '2024-01-09', status: 'present', subject: 'Web Development' },
    { date: '2024-01-10', status: 'late', subject: 'Database Management' },
    { date: '2024-01-11', status: 'present', subject: 'Algorithm Design' },
    { date: '2024-01-12', status: 'present', subject: 'System Design' },
  ]);

  const [selectedSubject, setSelectedSubject] = useState('Data Structures');
  const [showQR, setShowQR] = useState(false);

  const subjectAttendance = [
    { subject: 'Data Structures', present: 28, absent: 2, late: 5, percentage: 93 },
    { subject: 'Web Development', present: 30, absent: 1, late: 4, percentage: 97 },
    { subject: 'Database Management', present: 25, absent: 3, late: 7, percentage: 83 },
    { subject: 'Algorithm Design', present: 32, absent: 0, late: 3, percentage: 99 },
    { subject: 'System Design', present: 27, absent: 2, late: 6, percentage: 90 },
  ];

  const chartData = subjectAttendance.map(s => ({
    subject: s.subject.split(' ')[0],
    present: s.present,
    absent: s.absent,
    late: s.late,
  }));

  const generateQRValue = () => {
    return `ATTENDANCE_${Date.now()}_${selectedSubject}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Attendance Tracking</h2>
          <p className="text-gray-500 mt-1">Track and manage attendance records with QR code scanning</p>
        </div>
        <button
          onClick={() => setShowQR(!showQR)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
        >
          <Camera size={20} />
          {showQR ? 'Hide QR' : 'Show QR Code'}
        </button>
      </div>

      {/* QR Code Section */}
      {showQR && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Attendance QR Code</h3>
            <p className="text-sm text-gray-600 mb-6">Subject: {selectedSubject}</p>
            
            <div className="flex justify-center mb-6">
              <QRCodeCanvas
                value={generateQRValue()}
                size={256}
                level="H"
                includeMargin={true}
              />
            </div>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-4"
            >
              {subjectAttendance.map(s => (
                <option key={s.subject} value={s.subject}>{s.subject}</option>
              ))}
            </select>

            <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
              <Download size={18} />
              Download QR Code
            </button>

            <p className="text-xs text-gray-500 mt-4">QR codes are valid for 24 hours. Each subject has a unique code.</p>
          </div>
        </div>
      )}

      {/* Attendance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <p className="text-sm text-gray-600">Present Days</p>
          <p className="text-3xl font-bold text-green-600 mt-2">142</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-500">
          <p className="text-sm text-gray-600">Absent Days</p>
          <p className="text-3xl font-bold text-red-600 mt-2">8</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500">
          <p className="text-sm text-gray-600">Late Arrivals</p>
          <p className="text-3xl font-bold text-yellow-600 mt-2">25</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-indigo-500">
          <p className="text-sm text-gray-600">Overall %</p>
          <p className="text-3xl font-bold text-indigo-600 mt-2">92%</p>
        </div>
      </div>

      {/* Attendance Chart */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject-wise Attendance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="subject" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
            <Legend />
            <Bar dataKey="present" fill="#10b981" radius={[8, 8, 0, 0]} />
            <Bar dataKey="absent" fill="#ef4444" radius={[8, 8, 0, 0]} />
            <Bar dataKey="late" fill="#f59e0b" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Subject-wise Attendance Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wide">Subject</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Present</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Absent</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Late</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Attendance %</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {subjectAttendance.map((record, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{record.subject}</td>
                  <td className="px-6 py-4 text-center text-gray-600">{record.present}</td>
                  <td className="px-6 py-4 text-center text-gray-600">{record.absent}</td>
                  <td className="px-6 py-4 text-center text-gray-600">{record.late}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      record.percentage >= 75
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {record.percentage}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {record.percentage >= 75 ? (
                      <CheckCircle size={20} className="text-green-600 mx-auto" />
                    ) : (
                      <AlertCircle size={20} className="text-red-600 mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Records */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Attendance Records</h3>
        <div className="space-y-3">
          {attendanceRecords.map((record, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
              <div>
                <p className="font-medium text-gray-900">{record.subject}</p>
                <p className="text-sm text-gray-500">{record.date}</p>
              </div>
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                record.status === 'present'
                  ? 'bg-green-100 text-green-700'
                  : record.status === 'late'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttendanceTracking;
