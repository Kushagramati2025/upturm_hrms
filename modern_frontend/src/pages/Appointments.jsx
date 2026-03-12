import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

const Appointments = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/appointments/')
            .then(res => {
                setAppointments(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const isToday = location.pathname.includes('/today');
    const isUpcoming = location.pathname.includes('/upcoming');
    const todayStr = new Date().toISOString().split('T')[0];

    let displayAppointments = appointments;
    if (isToday) {
        displayAppointments = appointments.filter(a => a.app_date === todayStr);
    } else if (isUpcoming) {
        displayAppointments = appointments.filter(a => a.app_date > todayStr);
    }

    const title = isToday ? "Today's Appointments" : isUpcoming ? "Upcoming Appointments" : "Appointments Desk";

    return (
        <div className="p-8 bg-slate-50 min-h-full">
            <div className="flex justify-between items-center mb-8 fade-in">
                <div>
                    <h1 className="text-3xl tracking-tight text-slate-800 font-bold">{title}</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Manage and view scheduled interactions.</p>
                </div>
                <button onClick={() => navigate('/appointments/add')} className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 px-6 rounded-xl shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-0.5 fade-in cursor-pointer flex items-center space-x-2">
                    <span>+ Book Slot</span>
                </button>
            </div>

            <div className="glass-card overflow-hidden fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200/60">
                        <thead className="bg-slate-50/50">
                            <tr>
                                {['ID', 'Patient / Date', 'Timing', 'Doctor', 'Status / Remark', 'Actions'].map(h => (
                                    <th key={h} className="px-6 py-4 text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/60">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="text-center p-8 text-slate-400 font-medium">Loading schedules...</td>
                                </tr>
                            ) : displayAppointments.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="text-center p-8 text-slate-400 font-medium">No appointments found.</td>
                                </tr>
                            ) : (
                                displayAppointments.map(app => (
                                    <tr key={app.id} className="hover:bg-emerald-50/40 transition-colors duration-200 cursor-pointer">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-800">#{app.id}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-700">
                                            <div className="flex flex-col">
                                                <span className="text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded w-max text-xs font-bold mb-1">Patient Legacy ID: {app.patient_id_legacy}</span>
                                                <span className="text-slate-600 font-medium flex items-center space-x-1">
                                                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                    <span>{app.app_date || 'N/A'}</span>
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            <div className="flex space-x-2 items-center">
                                                <span className="font-bold text-slate-700">{app.starttime || '00:00'}</span>
                                                <span className="text-slate-400">→</span>
                                                <span className="font-bold text-slate-700">{app.endtime || '00:00'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-semibold">{app.doctor}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <div className="flex flex-col space-y-2">
                                                <span className={`px-2 py-0.5 inline-flex text-[10px] leading-5 font-bold rounded shadow-sm w-max ${app.sms_sent ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
                                                    SMS: {app.sms_sent ? 'Delivered' : 'Pending'}
                                                </span>
                                                <span className="text-xs text-slate-500 truncate max-w-[150px]">{app.remark || 'No remarks'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button className="text-emerald-600 hover:text-emerald-900 transition-colors bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg mr-2">Edit</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Appointments;
