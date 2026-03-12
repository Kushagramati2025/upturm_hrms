import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Billing = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/payments/')
            .then(res => {
                setPayments(res.data);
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
                    <h1 className="text-3xl tracking-tight text-slate-800 font-bold">Billing & Invoices</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Manage patient financial statements.</p>
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-xl shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-0.5 fade-in cursor-pointer flex items-center space-x-2">
                    <span>+ Create Invoice</span>
                </button>
            </div>

            <div className="glass-card overflow-hidden fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200/60">
                        <thead className="bg-slate-50/50">
                            <tr>
                                {['Invoice', 'Patient / Date', 'Subtotal', 'Discount', 'Net Total', 'Paid', 'Status', 'Balance'].map(h => (
                                    <th key={h} className="px-6 py-4 text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/60">
                            {loading ? (
                                <tr><td colSpan="8" className="text-center p-8 text-slate-400 font-medium">Fetching invoices...</td></tr>
                            ) : payments.length === 0 ? (
                                <tr><td colSpan="8" className="text-center p-8 text-slate-400 font-medium">No invoices found.</td></tr>
                            ) : (
                                payments.map(payment => {
                                    const total = parseFloat(payment.gross_total) || 0;
                                    const paid = parseFloat(payment.amount_received) || 0;
                                    const balance = total - paid;
                                    const isFullyPaid = balance <= 0;

                                    return (
                                        <tr key={payment.id} className="hover:bg-indigo-50/40 transition-colors duration-200 cursor-pointer">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-800">
                                                <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200/60">
                                                    {payment.invoice_number || 'INV-NA'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-700">
                                                <div className="flex flex-col">
                                                    <span className="text-slate-800">{payment.patient_legacy_id}</span>
                                                    <span className="text-xs text-slate-400 font-medium mt-1 uppercase tracking-widest">{payment.date}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-500 font-medium">
                                                ${parseFloat(payment.subtotal).toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-xs text-rose-500 font-medium tracking-tight">
                                                - ${parseFloat(payment.discount).toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-800">
                                                ${total.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-emerald-600">
                                                ${paid.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-lg shadow-sm ${isFullyPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {isFullyPaid ? 'Paid' : 'Partial'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-bold text-rose-600">
                                                {balance > 0 ? `$${balance.toFixed(2)} Due` : '-'}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default Billing;
