import { Link, useLocation } from 'react-router-dom';
import { useRole } from '../../hooks/useRole';
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  CheckCircle,
  Receipt,
  X,
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { canCreateRequest, canApproveRequest, canUploadReceipt, getDashboardRoute } = useRole();

  const menuItems = [
    {
      label: 'Dashboard',
      path: getDashboardRoute(),
      icon: LayoutDashboard,
      show: true,
    },
    {
      label: 'My Requests',
      path: '/requests',
      icon: FileText,
      show: true,
    },
    {
      label: 'Create Request',
      path: '/requests/new',
      icon: PlusCircle,
      show: canCreateRequest(),
    },
    {
      label: 'Approval Queue',
      path: '/requests/approval-queue',
      icon: CheckCircle,
      show: canApproveRequest(),
    },
    {
      label: 'Receipts',
      path: '/receipts',
      icon: Receipt,
      show: canUploadReceipt(),
    },
  ].filter((item) => item.show);

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white shadow-lg z-50 w-64 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
            <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                    isActive(item.path)
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

