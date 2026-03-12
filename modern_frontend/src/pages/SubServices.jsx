import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SubServices = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/sub-services/').then(res => setData(res.data)).catch(console.error);
    }, []);

    return (
        <div className="p-8 bg-gray-50 min-h-full">
            <h1 className="text-2xl font-normal text-gray-700 tracking-wide mb-6">Sub Services</h1>
            <div className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {['ID', 'Main Service ID', 'Name', 'Fee', 'Created At'].map(h => (
                                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.map(item => (
                            <tr key={item.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">{item.main_service_legacy_id}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-800">{item.name || '-'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">${parseFloat(item.fee).toFixed(2)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(item.created_at).toLocaleDateString()}</td>
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr><td colSpan="5" className="text-center p-4 text-gray-500">No Sub Services Found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default SubServices;
