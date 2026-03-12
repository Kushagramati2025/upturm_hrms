import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddAppointment = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        patient_id_legacy: '', doctor: '', app_date: '', starttime: '', endtime: '', remark: '', sms_sent: false
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        axios.post('http://127.0.0.1:8000/api/appointments/', formData)
            .then(() => {
                setLoading(false);
                navigate('/appointments');
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
                alert('Error creating appointment');
            });
    };

    return (
        <div className="p-8 bg-slate-50 min-h-full">
            <div className="mb-8 fade-in">
                <h1 className="text-3xl tracking-tight text-slate-800 font-bold">Book Appointment</h1>
                <p className="text-slate-500 mt-1 text-sm font-medium">Schedule a new interaction.</p>
            </div>

            <div className="glass-card max-w-3xl fade-in" style={{ animationDelay: '0.1s' }}>
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Patient Legacy ID</label>
                            <input type="text" required value={formData.patient_id_legacy} onChange={e => setFormData({ ...formData, patient_id_legacy: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="E.g. 1" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Doctor Name</label>
                            <input type="text" value={formData.doctor} onChange={e => setFormData({ ...formData, doctor: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="Dr. Smith" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Date</label>
                            <input type="date" required value={formData.app_date} onChange={e => setFormData({ ...formData, app_date: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Time (Start)</label>
                                <input type="time" required value={formData.starttime} onChange={e => setFormData({ ...formData, starttime: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Time (End)</label>
                                <input type="time" required value={formData.endtime} onChange={e => setFormData({ ...formData, endtime: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Remarks</label>
                        <textarea value={formData.remark} onChange={e => setFormData({ ...formData, remark: e.target.value })} rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="Notes..."></textarea>
                    </div>
                    <div className="flex items-center space-x-3 mb-4">
                        <input type="checkbox" id="sms" checked={formData.sms_sent} onChange={e => setFormData({ ...formData, sms_sent: e.target.checked })} className="w-5 h-5 text-emerald-600 rounded bg-slate-100 border-slate-300 focus:ring-emerald-500 focus:ring-2 cursor-pointer" />
                        <label htmlFor="sms" className="text-sm font-bold text-slate-700 cursor-pointer">Queue SMS Notification</label>
                    </div>
                    <div className="flex justify-end pt-4">
                        <button type="submit" disabled={loading} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-emerald-500/30 transition-all hover:-translate-y-0.5">
                            {loading ? 'Processing...' : 'Book Appointment'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddAppointment;
