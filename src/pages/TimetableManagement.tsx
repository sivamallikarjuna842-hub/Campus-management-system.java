import { useState } from 'react';
import { Plus, Edit, Trash2, Clock } from 'lucide-react';

interface TimeSlot {
  id: number;
  day: string;
  time: string;
  subject: string;
  instructor: string;
  room: string;
  type: 'lecture' | 'practical' | 'tutorial';
}

const TimetableManagement = () => {
  const [timeSlots] = useState<TimeSlot[]>([
    { id: 1, day: 'Monday', time: '09:00 - 10:30', subject: 'Data Structures', instructor: 'Dr. Sharma', room: 'A101', type: 'lecture' },
    { id: 2, day: 'Monday', time: '11:00 - 12:30', subject: 'Web Development', instructor: 'Prof. Singh', room: 'L201', type: 'lecture' },
    { id: 3, day: 'Monday', time: '14:00 - 15:30', subject: 'Database Management', instructor: 'Dr. Patel', room: 'Lab1', type: 'practical' },
    { id: 4, day: 'Tuesday', time: '09:00 - 10:30', subject: 'Algorithm Design', instructor: 'Dr. Kumar', room: 'A102', type: 'lecture' },
    { id: 5, day: 'Tuesday', time: '11:00 - 12:00', subject: 'System Design', instructor: 'Prof. Verma', room: 'S201', type: 'tutorial' },
    { id: 6, day: 'Tuesday', time: '14:00 - 15:30', subject: 'Web Development', instructor: 'Prof. Singh', room: 'Lab2', type: 'practical' },
    { id: 7, day: 'Wednesday', time: '09:00 - 10:30', subject: 'Database Management', instructor: 'Dr. Patel', room: 'A103', type: 'lecture' },
    { id: 8, day: 'Wednesday', time: '11:00 - 12:30', subject: 'Data Structures', instructor: 'Dr. Sharma', room: 'S202', type: 'tutorial' },
    { id: 9, day: 'Wednesday', time: '14:00 - 15:30', subject: 'Algorithm Design', instructor: 'Dr. Kumar', room: 'Lab1', type: 'practical' },
    { id: 10, day: 'Thursday', time: '09:00 - 10:30', subject: 'System Design', instructor: 'Prof. Verma', room: 'A104', type: 'lecture' },
    { id: 11, day: 'Thursday', time: '11:00 - 12:30', subject: 'Web Development', instructor: 'Prof. Singh', room: 'L202', type: 'lecture' },
    { id: 12, day: 'Friday', time: '10:00 - 11:30', subject: 'Data Structures', instructor: 'Dr. Sharma', room: 'Lab2', type: 'practical' },
  ]);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlotOptions = ['09:00 - 10:30', '11:00 - 12:30', '14:00 - 15:30', '16:00 - 17:30'];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'lecture':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'practical':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'tutorial':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Timetable Management</h2>
          <p className="text-gray-500 mt-1">Manage and view class schedule</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
          <Plus size={20} />
          Add Class
        </button>
      </div>

      {/* Grid View Timetable */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
                <th className="px-6 py-4 text-left font-semibold">Time</th>
                {days.map((day) => (
                  <th key={day} className="px-6 py-4 text-center font-semibold">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {timeSlotOptions.map((timeSlot) => (
                <tr key={timeSlot} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-900 whitespace-nowrap bg-gray-50">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-indigo-600" />
                      {timeSlot}
                    </div>
                  </td>
                  {days.map((day) => {
                    const slot = timeSlots.find(s => s.day === day && s.time === timeSlot);
                    return (
                      <td key={`${day}-${timeSlot}`} className="px-6 py-4 text-center">
                        {slot ? (
                          <div className={`p-3 rounded-lg border-2 ${getTypeColor(slot.type)}`}>
                            <p className="font-semibold text-sm">{slot.subject}</p>
                            <p className="text-xs mt-1">{slot.instructor}</p>
                            <p className="text-xs font-medium mt-1">{slot.room}</p>
                          </div>
                        ) : (
                          <div className="text-gray-300 text-sm">-</div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* List View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {days.map((day) => (
          <div key={day} className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{day}</h3>
            <div className="space-y-3">
              {timeSlots
                .filter(slot => slot.day === day)
                .sort((a, b) => a.time.localeCompare(b.time))
                .map((slot) => (
                  <div key={slot.id} className={`p-4 rounded-lg border-2 ${getTypeColor(slot.type)}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-semibold">{slot.subject}</p>
                        <p className="text-sm mt-1">
                          <span className="font-medium">Time:</span> {slot.time}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Instructor:</span> {slot.instructor}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Room:</span> {slot.room}
                        </p>
                        <p className="text-xs mt-2 font-medium uppercase tracking-wide opacity-75">
                          {slot.type}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button className="p-2 hover:bg-white rounded-lg transition-colors">
                          <Edit size={16} />
                        </button>
                        <button className="p-2 hover:bg-white rounded-lg transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-600">Total Classes</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{timeSlots.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-600">Lectures</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{timeSlots.filter(s => s.type === 'lecture').length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-600">Practical Sessions</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{timeSlots.filter(s => s.type === 'practical').length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <p className="text-sm text-gray-600">Tutorials</p>
          <p className="text-3xl font-bold text-purple-600 mt-2">{timeSlots.filter(s => s.type === 'tutorial').length}</p>
        </div>
      </div>
    </div>
  );
};

export default TimetableManagement;
