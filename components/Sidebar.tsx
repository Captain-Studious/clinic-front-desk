import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, UsersIcon, CalendarDaysIcon, MedicalIcon, LogoutIcon } from './icons/Icons';

interface SidebarProps {
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
  const navLinkClasses = 'flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors';
  const activeNavLinkClasses = 'bg-primary text-white';

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`;

  return (
    <aside className="w-64 bg-dark text-white flex flex-col p-4 border-r border-gray-700">
      <div className="flex items-center gap-3 mb-10 px-2">
         <div className="bg-primary/10 p-2 rounded-lg">
             <MedicalIcon className="h-8 w-8 text-primary"/>
         </div>
         <h1 className="text-xl font-bold text-light">Front Desk</h1>
      </div>
      <nav className="flex-1 flex flex-col gap-2">
        <NavLink to="/dashboard" className={getNavLinkClass}>
          <HomeIcon className="h-5 w-5 mr-3" />
          Dashboard
        </NavLink>
        <NavLink to="/queue" className={getNavLinkClass}>
          <UsersIcon className="h-5 w-5 mr-3" />
          Patient Queue
        </NavLink>
        <NavLink to="/appointments" className={getNavLinkClass}>
          <CalendarDaysIcon className="h-5 w-5 mr-3" />
          Appointments
        </NavLink>
        <NavLink to="/doctors" className={getNavLinkClass}>
          <MedicalIcon className="h-5 w-5 mr-3" />
          Doctors
        </NavLink>
      </nav>
      <div>
        <button onClick={onLogout} className={`${navLinkClasses} w-full`}>
          <LogoutIcon className="h-5 w-5 mr-3" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;