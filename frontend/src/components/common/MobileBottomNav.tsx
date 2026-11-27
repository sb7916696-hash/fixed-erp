import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Calendar,
  ClipboardCheck,
  CalendarDays,
  Menu,
  BookOpen,
  GraduationCap,
  Users,
  UserCheck,
} from 'lucide-react';

interface MobileBottomNavProps {
  onOpenMenu?: () => void;
}

export function MobileBottomNav({ onOpenMenu }: MobileBottomNavProps) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const role = user.role;

  // Determine items based on role
  let items = [
    { label: 'Dashboard', url: '/student/dashboard', icon: LayoutDashboard },
    { label: 'Attendance', url: '/student/academics/attendance', icon: ClipboardCheck },
    { label: 'Timetable', url: '/student/academics/timetable', icon: Calendar },
    { label: 'Leave', url: '/student/academics/leave', icon: CalendarDays },
  ];

  if (role === 'superadmin' || role === 'super-admin') {
    items = [
      { label: 'Dashboard', url: '/admin/superadmin', icon: LayoutDashboard },
      { label: 'Depts', url: '/admin/superadmin/departments', icon: GraduationCap },
      { label: 'Students', url: '/admin/superadmin/students', icon: Users },
      { label: 'Faculty', url: '/admin/superadmin/faculty', icon: UserCheck },
    ];
  } else if (role === 'department-admin') {
    items = [
      { label: 'Dashboard', url: '/admin/department-admin/dashboard', icon: LayoutDashboard },
      { label: 'Allocation', url: '/admin/department-admin/subject-allocation', icon: BookOpen },
      { label: 'Timetable', url: '/admin/department-admin/timetable', icon: Calendar },
      { label: 'Leave', url: '/admin/department-admin/leave', icon: CalendarDays },
    ];
  } else if (role === 'faculty') {
    items = [
      { label: 'Dashboard', url: '/faculty/dashboard', icon: LayoutDashboard },
      { label: 'Timetable', url: '/faculty/timetable', icon: Calendar },
      { label: 'Attendance', url: '/faculty/attendance', icon: ClipboardCheck },
      { label: 'Leave', url: '/faculty/leave-management', icon: CalendarDays },
    ];
  }

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border shadow-[0_-4px_16px_rgba(0,0,0,0.06)] px-2 py-1.5 safe-area-bottom">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.url;
          return (
            <NavLink
              key={item.url}
              to={item.url}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 min-w-[56px] ${
                isActive
                  ? 'text-primary font-bold scale-105'
                  : 'text-muted-foreground hover:text-foreground font-medium'
              }`}
            >
              <div
                className={`p-1 rounded-lg transition-colors ${
                  isActive ? 'bg-primary/10 text-primary' : 'transparent'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
            </NavLink>
          );
        })}

        {/* Menu Tab Button to toggle full mobile drawer */}
        <button
          onClick={onOpenMenu}
          className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-muted-foreground hover:text-foreground transition-all duration-200 min-w-[56px]"
          aria-label="Open Full Navigation Menu"
        >
          <div className="p-1 rounded-lg">
            <Menu className="w-5 h-5" />
          </div>
          <span className="text-[10px] mt-0.5 tracking-tight font-medium">Menu</span>
        </button>
      </div>
    </nav>
  );
}
