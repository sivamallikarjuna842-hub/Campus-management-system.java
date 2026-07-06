import { Users, Clock, Calendar, FileText, CreditCard, Briefcase, Brain, Calendar as CalendarIcon, LayoutDashboard, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentModule: string;
  onModuleChange: (module: any) => void;
  userRole: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, currentModule, onModuleChange, userRole }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, visible: true },
    { id: 'students', label: 'Student Management', icon: Users, visible: userRole === 'admin' || userRole === 'faculty' },
    { id: 'attendance', label: 'Attendance Tracking', icon: Clock, visible: true },
    { id: 'timetable', label: 'Timetable', icon: Calendar, visible: true },
    { id: 'assignments', label: 'Assignments', icon: FileText, visible: true },
    { id: 'fees', label: 'Fee Management', icon: CreditCard, visible: userRole === 'student' || userRole === 'admin' },
    { id: 'placement', label: 'Placement Portal', icon: Briefcase, visible: true },
    { id: 'ai-assistant', label: 'AI Study Assistant', icon: Brain, visible: true },
    { id: 'events', label: 'Events', icon: CalendarIcon, visible: true },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static w-64 h-screen bg-gradient-to-b from-indigo-600 to-indigo-800 text-white shadow-lg transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-indigo-500">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-indigo-600 font-bold text-lg">📚</span>
              </div>
              <div>
                <h1 className="font-bold text-lg">CampusHub</h1>
                <p className="text-xs text-indigo-200">Smart Campus System</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 lg:hidden p-2 hover:bg-indigo-500 rounded-lg"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
            {menuItems
              .filter(item => item.visible)
              .map((item) => {
                const Icon = item.icon;
                const isActive = currentModule === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onModuleChange(item.id);
                      onClose();
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-white text-indigo-600 font-semibold shadow-lg'
                        : 'text-indigo-100 hover:bg-indigo-500'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-indigo-500">
            <p className="text-xs text-indigo-200 text-center">v2.0 Campus Management</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
