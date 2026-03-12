import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';
import Prescriptions from './pages/Prescriptions';
import MainServices from './pages/MainServices';
import SubServices from './pages/SubServices';
import Categories from './pages/Categories';
import CaseHistory from './pages/CaseHistory';
import Documents from './pages/Documents';
import AddPatient from './pages/AddPatient';
import AddAppointment from './pages/AddAppointment';
import AddMedicine from './pages/AddMedicine';
import AddPrescription from './pages/AddPrescription';
import Pharmacy from './pages/Pharmacy';
import Billing from './pages/Billing';
import Profile from './pages/Profile';

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = React.useState({ patients: 0, appointments: 0, medicines: 0, prescriptions: 0 });

  React.useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/stats/')
      .then(res => setStats(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-8 bg-slate-50 min-h-full">
      <h1 className="text-3xl tracking-tight text-slate-800 mb-8 font-bold fade-in">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10 fade-in" style={{ animationDelay: '0.1s' }}>

        <div onClick={() => navigate('/patients')} className="bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl shadow-xl shadow-blue-500/20 flex flex-col justify-between overflow-hidden relative group cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/30">
          <div className="p-6 w-full flex justify-between items-start z-10 relative">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
            <div>
              <div className="text-4xl font-extrabold text-white tracking-tight">{stats.patients}</div>
              <div className="text-blue-100 font-medium mt-1 uppercase tracking-wider text-xs">Total Patients</div>
            </div>
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            </div>
          </div>
          <div className="bg-white/10 w-full py-2.5 px-6 flex justify-between items-center text-xs text-blue-50 font-semibold group-hover:bg-white/20 transition-colors backdrop-blur-sm">
            <span>View all patients</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>

        <div onClick={() => navigate('/appointments')} className="bg-gradient-to-br from-emerald-400 to-teal-600 rounded-2xl shadow-xl shadow-teal-500/20 flex flex-col justify-between overflow-hidden relative group cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-500/30">
          <div className="p-6 w-full flex justify-between items-start z-10 relative">
            <div className="absolute -left-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
            <div>
              <div className="text-4xl font-extrabold text-white tracking-tight">{stats.appointments}</div>
              <div className="text-teal-100 font-medium mt-1 uppercase tracking-wider text-xs">Appointments</div>
            </div>
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
          </div>
          <div className="bg-white/10 w-full py-2.5 px-6 flex justify-between items-center text-xs text-teal-50 font-semibold group-hover:bg-white/20 transition-colors backdrop-blur-sm">
            <span>Manage schedules</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>

        <div onClick={() => navigate('/pharmacy')} className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl shadow-xl shadow-orange-500/20 flex flex-col justify-between overflow-hidden relative group cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/30">
          <div className="p-6 w-full flex justify-between items-start z-10 relative">
            <div className="absolute right-0 top-1/2 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
            <div>
              <div className="text-4xl font-extrabold text-white tracking-tight">{stats.medicines}</div>
              <div className="text-orange-100 font-medium mt-1 uppercase tracking-wider text-xs">Total Stock</div>
            </div>
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            </div>
          </div>
          <div className="bg-white/10 w-full py-2.5 px-6 flex justify-between items-center text-xs text-orange-50 font-semibold group-hover:bg-white/20 transition-colors backdrop-blur-sm">
            <span>Pharmacy inventory</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>

        <div onClick={() => navigate('/prescriptions')} className="bg-gradient-to-br from-rose-400 to-red-600 rounded-2xl shadow-xl shadow-red-500/20 flex flex-col justify-between overflow-hidden relative group cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-500/30">
          <div className="p-6 w-full flex justify-between items-start z-10 relative">
            <div className="absolute left-1/2 -top-10 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
            <div>
              <div className="text-4xl font-extrabold text-white tracking-tight">{stats.prescriptions}</div>
              <div className="text-red-100 font-medium mt-1 uppercase tracking-wider text-xs">Prescriptions</div>
            </div>
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
          </div>
          <div className="bg-white/10 w-full py-2.5 px-6 flex justify-between items-center text-xs text-red-50 font-semibold group-hover:bg-white/20 transition-colors backdrop-blur-sm">
            <span>Recent notes</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>

      </div>

      <div className="glass-card fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="border-b border-slate-100 p-6 flex justify-between items-center">
          <div className="flex space-x-2">
            <button className="px-3 py-1.5 border border-slate-200 text-slate-600 bg-white rounded-lg hover:bg-slate-50 transition-colors shadow-sm">&lt;</button>
            <button className="px-3 py-1.5 border border-slate-200 text-slate-600 bg-white rounded-lg hover:bg-slate-50 transition-colors shadow-sm">&gt;</button>
            <button className="px-5 py-1.5 border border-slate-200 text-slate-600 bg-white rounded-lg font-medium ml-2 hover:bg-slate-50 transition-colors shadow-sm">Today</button>
          </div>
          <h2 className="text-2xl tracking-normal font-semibold text-slate-800">March 2026</h2>
          <div className="flex bg-slate-100 rounded-lg border border-slate-200 p-1 shadow-inner">
            <button className="px-4 py-1.5 text-xs font-bold text-slate-800 bg-white shadow rounded-md">Month</button>
            <button className="px-4 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors">Week</button>
            <button className="px-4 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors">Day</button>
          </div>
        </div>

        {/* Advanced Skeleton Calendar View */}
        <div className="p-8">
          <div className="grid grid-cols-7 gap-4 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-xs font-bold text-slate-400 uppercase tracking-wider">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-4">
            {[...Array(31)].map((_, i) => (
              <div key={i} className={`h-24 rounded-xl border border-slate-100 p-2 transition-all hover:border-indigo-300 hover:shadow-md cursor-pointer ${i === 14 ? 'bg-indigo-50 border-indigo-200' : 'bg-white'}`}>
                <span className={`text-sm font-semibold ${i === 14 ? 'text-indigo-600' : 'text-slate-500'}`}>{i + 1}</span>
                {i === 14 && <div className="mt-2 text-[10px] bg-indigo-500 text-white rounded px-2 py-1 truncate">Checkup - John S.</div>}
                {i === 5 && <div className="mt-2 text-[10px] bg-emerald-500 text-white rounded px-2 py-1 truncate">3 Appointments</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-slate-50">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/patients/add" element={<AddPatient />} />
            <Route path="/patients/history" element={<CaseHistory />} />
            <Route path="/patients/documents" element={<Documents />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/appointments/add" element={<AddAppointment />} />
            <Route path="/appointments/all" element={<Appointments />} />
            <Route path="/appointments/today" element={<Appointments />} />
            <Route path="/appointments/upcoming" element={<Appointments />} />
            <Route path="/pharmacy" element={<Pharmacy />} />
            <Route path="/pharmacy/add" element={<AddMedicine />} />
            <Route path="/pharmacy/categories" element={<Categories />} />
            <Route path="/services/main" element={<MainServices />} />
            <Route path="/services/sub" element={<SubServices />} />
            <Route path="/prescriptions" element={<Prescriptions />} />
            <Route path="/prescriptions/add" element={<AddPrescription />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
