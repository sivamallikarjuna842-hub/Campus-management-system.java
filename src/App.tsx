import { useState } from 'react';
import { Menu, X, LogOut } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import StudentManagement from './pages/StudentManagement';
import AttendanceTracking from './pages/AttendanceTracking';
import TimetableManagement from './pages/TimetableManagement';
import AssignmentSubmission from './pages/AssignmentSubmission';
import FeeManagement from './pages/FeeManagement';
import PlacementPortal from './pages/PlacementPortal';
import AIStudyAssistant from './pages/AIStudyAssistant';
import EventManagement from './pages/EventManagement';
import Login from './pages/Login';

type Module = 'dashboard' | 'students' | 'attendance' | 'timetable' | 'assignments' | 'fees' | 'placement' | 'ai-assistant' | 'events';

export default function App() {
  const [currentModule, setCurrentModule] = useState<Module>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'student' | 'admin' | 'faculty'>('student');
  const [userName, setUserName] = useState('');

  const handleLogin = (role: 'student' | 'admin' | 'faculty', name: string) => {
    setIsLoggedIn(true);
    setUserRole(role);
    setUserName(name);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentModule('dashboard');
    setUserName('');
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const renderModule = () => {
    switch (currentModule) {
      case 'students':
        return <StudentManagement />;
      case 'attendance':
        return <AttendanceTracking />;
      case 'timetable':
        return <TimetableManagement />;
      case 'assignments':
        return <AssignmentSubmission />;
      case 'fees':
        return <FeeManagement />;
      case 'placement':
        return <PlacementPortal />;
      case 'ai-assistant':
        return <AIStudyAssistant />;
      case 'events':
        return <EventManagement />;
      default:
        return <Dashboard userRole={userRole} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentModule={currentModule}
        onModuleChange={setCurrentModule}
        userRole={userRole}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <h1 className="text-2xl font-bold text-gray-900">Smart Campus Management</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{userName}</p>
                <p className="text-xs text-gray-500 capitalize">{userRole}</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6">
            {renderModule()}
          </div>
        </div>
      </div>
    </div>
  );
}
