import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Patients = () => {
    const navigate = useNavigate();
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/patients/')
            .then(res => {
                setPatients(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="p-8 bg-slate-50 min-h-full">
            <div className="flex justify-between items-center mb-8 fade-in">
                <div>
                    <h1 className="text-3xl tracking-tight text-slate-800 font-bold">Patient Roster</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Manage and view all registered patients.</p>
                </div>
                <button onClick={() => navigate('/patients/add')} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-xl shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-0.5 fade-in cursor-pointer">
                    + Register Patient
                </button>
            </div>

            <div className="glass-card overflow-hidden fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200/60">
                        <thead className="bg-slate-50/50">
                            <tr>
                                {['ID', 'Name', 'Contact', 'Gender', 'Blood Group', 'Status', 'Actions'].map(h => (
                                    <th key={h} className="px-6 py-4 text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/60">
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="text-center p-8 text-slate-400 font-medium">Loading records...</td>
                                </tr>
                            ) : patients.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center p-8 text-slate-400 font-medium">No patients found.</td>
                                </tr>
                            ) : (
                                patients.map(patient => (
                                    <tr key={patient.id} className="hover:bg-indigo-50/40 transition-colors duration-200 cursor-pointer">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-800">#{patient.id}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-700">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold shadow-inner">
                                                    {patient.name.charAt(0)}
                                                </div>
                                                <span>{patient.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            <div className="font-medium">{patient.phone}</div>
                                            <div className="text-xs text-slate-400">{patient.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{patient.gender}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className="bg-rose-100 text-rose-700 px-2.5 py-1 rounded-lg text-xs font-bold shadow-sm">{patient.bloodgroup}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-lg shadow-sm ${patient.status ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
                                                }`}>
                                                {patient.status ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button className="text-indigo-600 hover:text-indigo-900 transition-colors bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg">View</button>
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

export default Patients;
