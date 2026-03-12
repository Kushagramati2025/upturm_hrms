import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CaseHistory = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/medical-history/').then(res => setData(res.data)).catch(console.error);
    }, []);

    return (
        <div className="p-8 bg-gray-50 min-h-full">
            <h1 className="text-2xl font-normal text-gray-700 tracking-wide mb-6">Case History</h1>
            <div className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {['ID', 'Date', 'Patient ID', 'Description'].map(h => (
                                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.map(item => (
                            <tr key={item.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                    <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2.5 py-0.5 rounded">{item.patient_legacy_id}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600 max-w-md truncate">{item.description || '-'}</td>
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr><td colSpan="4" className="text-center p-4 text-gray-500">No History Found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default CaseHistory;
