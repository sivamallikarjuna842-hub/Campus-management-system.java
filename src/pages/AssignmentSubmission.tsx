import { useState } from 'react';
import { Upload, Download, Eye, CheckCircle, AlertCircle, Clock, FileText } from 'lucide-react';

interface Assignment {
  id: number;
  title: string;
  subject: string;
  description: string;
  deadline: string;
  daysLeft: number;
  status: 'submitted' | 'pending' | 'overdue';
  grade?: number;
  feedback?: string;
}

const AssignmentSubmission = () => {
  const [assignments] = useState<Assignment[]>([
    {
      id: 1,
      title: 'Linked List Implementation',
      subject: 'Data Structures',
      description: 'Implement a complete linked list with insert, delete, and search operations',
      deadline: '2024-01-15',
      daysLeft: 5,
      status: 'pending',
    },
    {
      id: 2,
      title: 'React Todo App',
      subject: 'Web Development',
      description: 'Create a full-featured todo application with React and Tailwind CSS',
      deadline: '2024-01-20',
      daysLeft: 10,
      status: 'pending',
    },
    {
      id: 3,
      title: 'SQL Database Design',
      subject: 'Database Management',
      description: 'Design a normalized database schema for an e-commerce platform',
      deadline: '2024-01-10',
      daysLeft: 0,
      status: 'submitted',
      grade: 92,
      feedback: 'Excellent schema design! Good normalization.',
    },
    {
      id: 4,
      title: 'Binary Tree Traversal',
      subject: 'Data Structures',
      description: 'Implement DFS and BFS traversal for binary trees',
      deadline: '2024-01-08',
      daysLeft: -2,
      status: 'overdue',
    },
    {
      id: 5,
      title: 'API Design Project',
      subject: 'System Design',
      description: 'Design a RESTful API for a social media platform',
      deadline: '2024-01-22',
      daysLeft: 12,
      status: 'pending',
    },
    {
      id: 6,
      title: 'CSS Styling Challenge',
      subject: 'Web Development',
      description: 'Recreate a complex UI design using pure CSS',
      deadline: '2024-01-12',
      daysLeft: 2,
      status: 'submitted',
      grade: 88,
      feedback: 'Good CSS skills! Minor alignment issues.',
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'overdue':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted':
        return <CheckCircle size={20} />;
      case 'overdue':
        return <AlertCircle size={20} />;
      default:
        return <Clock size={20} />;
    }
  };

  const stats = {
    total: assignments.length,
    submitted: assignments.filter(a => a.status === 'submitted').length,
    pending: assignments.filter(a => a.status === 'pending').length,
    overdue: assignments.filter(a => a.status === 'overdue').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Assignment Submission</h2>
        <p className="text-gray-500 mt-1">Submit assignments and track your progress</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-indigo-600">
          <p className="text-sm text-gray-600">Total Assignments</p>
          <p className="text-3xl font-bold text-indigo-600 mt-2">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-600">
          <p className="text-sm text-gray-600">Submitted</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{stats.submitted}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-600">
          <p className="text-sm text-gray-600">Pending</p>
          <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pending}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-red-600">
          <p className="text-sm text-gray-600">Overdue</p>
          <p className="text-3xl font-bold text-red-600 mt-2">{stats.overdue}</p>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <FileText size={24} className="text-indigo-600" />
                  <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">{assignment.subject}</p>
                <p className="text-gray-700">{assignment.description}</p>
              </div>
              <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 font-medium whitespace-nowrap ${getStatusColor(assignment.status)}`}>
                {getStatusIcon(assignment.status)}
                {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
              </span>
            </div>

            {/* Deadline Info */}
            <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 uppercase font-semibold">Deadline</p>
                  <p className="text-lg font-semibold text-gray-900">{assignment.deadline}</p>
                </div>
                <div className={`text-center px-4 py-2 rounded-lg ${
                  assignment.daysLeft > 3
                    ? 'bg-green-100 text-green-700'
                    : assignment.daysLeft > 0
                    ? 'bg-yellow-100 text-yellow-700'
                    : assignment.daysLeft === 0
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  <p className="text-xs uppercase font-semibold">Days Left</p>
                  <p className="text-2xl font-bold">{assignment.daysLeft > 0 ? assignment.daysLeft : 'Overdue'}</p>
                </div>
              </div>
            </div>

            {/* Grade and Feedback */}
            {assignment.status === 'submitted' && assignment.grade && (
              <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-blue-600 uppercase font-semibold">Your Grade</p>
                    <p className="text-3xl font-bold text-blue-700">{assignment.grade}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-600 uppercase font-semibold">Feedback</p>
                    <p className="text-sm text-blue-700 mt-1">{assignment.feedback}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              {assignment.status === 'pending' || assignment.status === 'overdue' ? (
                <>
                  <label className="flex items-center gap-2 flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium cursor-pointer">
                    <Upload size={18} />
                    Submit Assignment
                    <input type="file" hidden accept=".pdf,.doc,.docx,.zip" />
                  </label>
                  <button className="flex items-center gap-2 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors font-medium">
                    <Download size={18} />
                    Download Rubric
                  </button>
                </>
              ) : (
                <>
                  <button className="flex items-center gap-2 flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors font-medium">
                    <Eye size={18} />
                    View Submission
                  </button>
                  <button className="flex items-center gap-2 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors font-medium">
                    <Download size={18} />
                    Download Feedback
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Submission Guidelines */}
      <div className="bg-blue-50 rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">Submission Guidelines</h3>
        <ul className="space-y-2 text-blue-800">
          <li className="flex gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>Submit your work before the deadline to avoid penalties</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>Accepted file formats: PDF, DOC, DOCX, ZIP (for multiple files)</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>Maximum file size: 50MB</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>Plagiarism detection is enabled for all submissions</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>You can resubmit multiple times until the deadline</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AssignmentSubmission;
