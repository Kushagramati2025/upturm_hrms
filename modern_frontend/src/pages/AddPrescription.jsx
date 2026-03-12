import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddPrescription = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        patient_legacy_id: '', date: '', history: '', medication: '', note: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        axios.post('http://127.0.0.1:8000/api/prescriptions/', formData)
            .then(() => {
                setLoading(false);
                navigate('/prescriptions');
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
                alert('Error adding prescription');
            });
    };

    return (
        <div className="p-8 bg-slate-50 min-h-full">
            <div className="mb-8 fade-in">
                <h1 className="text-3xl tracking-tight text-slate-800 font-bold">Write Prescription</h1>
                <p className="text-slate-500 mt-1 text-sm font-medium">Issue a new medical prescription.</p>
            </div>

            <div className="glass-card max-w-3xl fade-in" style={{ animationDelay: '0.1s' }}>
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Patient Legacy ID</label>
                            <input type="text" required value={formData.patient_legacy_id} onChange={e => setFormData({ ...formData, patient_legacy_id: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-rose-500 focus:outline-none" placeholder="E.g. 1" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Date</label>
                            <input type="date" required value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-rose-500 focus:outline-none" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Case History / Symptoms</label>
                        <textarea value={formData.history} onChange={e => setFormData({ ...formData, history: e.target.value })} rows="2" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-rose-500 focus:outline-none" placeholder="Patient arrived with..."></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Medication Prescribed</label>
                        <textarea value={formData.medication} onChange={e => setFormData({ ...formData, medication: e.target.value })} rows="2" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-rose-500 focus:outline-none" placeholder="Paracetamol 500mg..."></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Doctor's Note</label>
                        <textarea value={formData.note} onChange={e => setFormData({ ...formData, note: e.target.value })} rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-rose-500 focus:outline-none" placeholder="Take 2 times a day after meals..."></textarea>
                    </div>
                    <div className="flex justify-end pt-4">
                        <button type="submit" disabled={loading} className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-rose-500/30 transition-all hover:-translate-y-0.5">
                            {loading ? 'Saving...' : 'Issue Prescription'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddPrescription;
