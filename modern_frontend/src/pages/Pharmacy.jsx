import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Pharmacy = () => {
    const navigate = useNavigate();
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/medicines/')
            .then(res => {
                setMedicines(res.data);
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
                    <h1 className="text-3xl tracking-tight text-slate-800 font-bold">Pharmacy Inventory</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Real-time stock monitoring & tracking.</p>
                </div>
                <button onClick={() => navigate('/pharmacy/add')} className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2.5 px-6 rounded-xl shadow-lg shadow-amber-500/30 transition-all duration-300 hover:-translate-y-0.5 fade-in cursor-pointer flex items-center space-x-2">
                    <span>+ Add Stock</span>
                </button>
            </div>

            <div className="glass-card overflow-hidden fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200/60">
                        <thead className="bg-slate-50/50">
                            <tr>
                                {['M:ID', 'Medicine info', 'Generic', 'Company', 'Price', 'Stock', 'Expiary'].map(h => (
                                    <th key={h} className="px-6 py-4 text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/60">
                            {loading ? (
                                <tr><td colSpan="7" className="text-center p-8 text-slate-400 font-medium">Scanning inventory...</td></tr>
                            ) : medicines.length === 0 ? (
                                <tr><td colSpan="7" className="text-center p-8 text-slate-400 font-medium">Pharmacy is empty!</td></tr>
                            ) : (
                                medicines.map(med => (
                                    <tr key={med.id} className="hover:bg-amber-50/40 transition-colors duration-200 cursor-pointer">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-800">M#{med.id}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-700">
                                            <div className="flex flex-col">
                                                <span className="text-slate-800 text-sm font-bold tracking-tight">{med.name}</span>
                                                <span className="text-amber-600 text-[10px] font-bold uppercase tracking-wider bg-amber-50 rounded px-1.5 py-0.5 mt-1 w-max">
                                                    {med.category || 'Uncategorized'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-500 font-medium">{med.generic_name || '-'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-600 font-semibold">{med.company || '-'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className="font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded shadow-sm">
                                                ${parseFloat(med.price).toFixed(2)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-lg shadow-sm ${med.quantity > 50 ? 'bg-emerald-100 text-emerald-700' :
                                                med.quantity > 0 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                                                }`}>
                                                {med.quantity} in stock
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-rose-600">
                                            {med.expire_date || 'N/A'}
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
export default Pharmacy;
