import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddMedicine = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '', category: '', price: '', quantity: '', generic_name: '', company: '', expire_date: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        axios.post('http://127.0.0.1:8000/api/medicines/', formData)
            .then(() => {
                setLoading(false);
                navigate('/pharmacy');
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
                alert('Error adding medicine');
            });
    };

    return (
        <div className="p-8 bg-slate-50 min-h-full">
            <div className="mb-8 fade-in">
                <h1 className="text-3xl tracking-tight text-slate-800 font-bold">Add Medicine Stock</h1>
                <p className="text-slate-500 mt-1 text-sm font-medium">Record new inventory.</p>
            </div>

            <div className="glass-card max-w-3xl fade-in" style={{ animationDelay: '0.1s' }}>
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Medicine Name</label>
                            <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-none" placeholder="E.g. Paracetamol" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Generic Name</label>
                            <input type="text" value={formData.generic_name} onChange={e => setFormData({ ...formData, generic_name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-none" placeholder="Acetaminophen" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Category (Name)</label>
                            <input type="text" required value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-none" placeholder="Painkillers" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Company</label>
                            <input type="text" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-none" placeholder="Pharma Inc" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Price ($)</label>
                                <input type="number" step="0.01" required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Quantity</label>
                                <input type="number" required value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-none" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Expire Date</label>
                            <input type="date" required value={formData.expire_date} onChange={e => setFormData({ ...formData, expire_date: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-none" />
                        </div>
                    </div>
                    <div className="flex justify-end pt-4">
                        <button type="submit" disabled={loading} className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-amber-500/30 transition-all hover:-translate-y-0.5">
                            {loading ? 'Saving...' : 'Add Stock'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddMedicine;
