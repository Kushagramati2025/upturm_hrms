import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Documents = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/documents/').then(res => setData(res.data)).catch(console.error);
    }, []);

    return (
        <div className="p-8 bg-gray-50 min-h-full">
            <h1 className="text-2xl font-normal text-gray-700 tracking-wide mb-6">Patient Documents</h1>
            <div className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {['ID', 'Date', 'Patient ID', 'Title', 'File'].map(h => (
                                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.map(item => (
                            <tr key={item.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.doc_date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                    <span className="bg-teal-100 text-teal-800 text-xs font-semibold px-2.5 py-0.5 rounded">{item.patient_legacy_id}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-800">{item.title || '-'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
                                    <div className="flex items-center space-x-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>
                                        <span>{item.file_name || 'Download'}</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr><td colSpan="5" className="text-center p-4 text-gray-500">No Documents Found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default Documents;
