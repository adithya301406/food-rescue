
import React from 'react';
import { UserRole } from '../types';

interface RoleSwitcherProps {
  currentRole: UserRole;
  onSwitch: (role: UserRole) => void;
}

const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ currentRole, onSwitch }) => {
  const roles = [
    { id: UserRole.DONOR, label: 'Donor', icon: 'fa-utensils' },
    { id: UserRole.RECEIVER, label: 'Receiver', icon: 'fa-house-chimney' },
    { id: UserRole.DRIVER, label: 'Driver', icon: 'fa-motorcycle' },
    { id: UserRole.ADMIN, label: 'Admin', icon: 'fa-user-shield' },
  ];

  return (
    <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
      {roles.map((role) => (
        <button
          key={role.id}
          onClick={() => onSwitch(role.id)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            currentRole === role.id
              ? 'bg-white text-emerald-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <i className={`fa-solid ${role.icon}`}></i>
          <span className="hidden md:inline">{role.label}</span>
        </button>
      ))}
    </div>
  );
};

export default RoleSwitcher;
