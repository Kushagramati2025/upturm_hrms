import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NavItem = ({ to, icon, label, isSubItem = false, end = true }) => (
    <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
            `flex items-center space-x-3 px-4 py-2.5 rounded-xl transition-all duration-300 ${isActive
                ? 'bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/30'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            } ${isSubItem ? 'ml-8 text-sm py-2' : ''}`
        }
    >
        {icon && <span className={`w-5 h-5 flex items-center justify-center transition-transform ${isSubItem ? 'scale-75' : ''}`}>{icon}</span>}
        <span>{label}</span>
    </NavLink>
);

const NavGroup = ({ icon, label, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="space-y-1">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl transition-all duration-300 ${isOpen ? 'bg-slate-800/50 text-white font-medium' : ''}`}
            >
                <div className="flex items-center space-x-3">
                    {icon && <span className="w-5 h-5 flex items-center justify-center">{icon}</span>}
                    <span className="font-medium">{label}</span>
                </div>
                <svg
                    className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-400' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="space-y-1 mt-1">{children}</div>
            </div>
        </div>
    );
};

const Sidebar = () => {
    return (
        <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col h-full overflow-y-auto z-50">
            <div className="p-6 pb-2">
                <div className="flex items-center space-x-3 mb-1">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <span className="text-white font-bold text-xl">D</span>
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-white m-0 drop-shadow-sm">DoctorPlus</h2>
                </div>
                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest pl-12 mt-1">
                    Modernized
                </p>
            </div>

            <nav className="flex-1 px-4 mt-8 space-y-2 pb-6">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-4">
                    Main Navigation
                </div>

                <NavItem to="/" label="Dashboard" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>} />

                <NavGroup label="Patient" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}>
                    <NavItem to="/patients" label="Patient List" isSubItem />
                    <NavItem to="/patients/add" label="Add New Profile" isSubItem />
                    <NavItem to="/billing" label="Payments" isSubItem />
                    <NavItem to="/patients/history" label="Case History" isSubItem />
                    <NavItem to="/patients/documents" label="Documents" isSubItem />
                </NavGroup>

                <NavGroup label="Appointment" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}>
                    <NavItem to="/appointments/add" label="Add Appointment" isSubItem />
                    <NavItem to="/appointments/all" label="All Appointment" isSubItem />
                    <NavItem to="/appointments" label="Appointment" isSubItem />
                    <NavItem to="/appointments/today" label="Today's Appointment" isSubItem />
                    <NavItem to="/appointments/upcoming" label="Upcoming Appointment" isSubItem />
                </NavGroup>

                <NavGroup label="Services" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}>
                    <NavItem to="/services/main" label="Main Services" isSubItem />
                    <NavItem to="/services/sub" label="Sub Services" isSubItem />
                </NavGroup>

                <NavGroup label="Prescription" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>}>
                    <NavItem to="/prescriptions/add" label="Add Prescription" isSubItem />
                    <NavItem to="/prescriptions" label="Prescription" isSubItem />
                </NavGroup>

                <NavGroup label="Medicine" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>}>
                    <NavItem to="/pharmacy/add" label="Add Medicine" isSubItem />
                    <NavItem to="/pharmacy/categories" label="Medicine Category" isSubItem />
                    <NavItem to="/pharmacy" label="Medicine List" isSubItem />
                </NavGroup>

                <NavItem to="/profile" label="Profile" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
            </nav>

            <div className="p-5 border-t border-slate-800/80 bg-slate-900">
                <button className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 text-rose-400 bg-rose-500/10 hover:text-white hover:bg-rose-500 rounded-xl transition-all duration-300 font-medium group border border-rose-500/20">
                    <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                    <span>Log out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
