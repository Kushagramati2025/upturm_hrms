import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Profile = () => {
    const [profile, setProfile] = useState({
        firstName: '',
        lastName: '',
        email: '',
        userName: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/profiles/')
            .then(res => {
                if (res.data && res.data.length > 0) {
                    const admin = res.data[0];
                    setProfile({
                        firstName: admin.first_name || '',
                        lastName: admin.last_name || '',
                        email: admin.username || '',
                        userName: admin.username || ''
                    });
                }
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    if (loading) {
        return <div className="p-8 text-center text-gray-500">Loading profile...</div>;
    }

    return (
        <div className="p-8 bg-gray-50 min-h-full">
            <div className="flex justify-between items-center border-b border-gray-300 pb-4 mb-6">
                <h1 className="text-2xl font-normal text-gray-700 font-sans tracking-wide">
                    Admin Profile
                </h1>
                <div className="text-sm font-semibold text-gray-500">
                    <span className="text-gray-400">Home</span> &gt; <span className="text-gray-400">Dashboard</span>
                </div>
            </div>

            <div className="bg-white rounded-sm shadow-sm border border-gray-200 p-6 flex items-start space-x-6 mb-8">
                <div className="w-24 h-24 rounded overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
                        alt="Admin Profile"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="flex flex-col space-y-2 mt-2">
                    <div>
                        <span className="font-bold text-gray-800 tracking-wide text-[15px]">First Name: </span>
                        <span className="text-gray-600 text-sm">{profile.firstName}</span>
                    </div>
                    <div>
                        <span className="font-bold text-gray-800 tracking-wide text-[15px]">Last Name: </span>
                        <span className="text-gray-600 text-sm">{profile.lastName}</span>
                    </div>
                    <div>
                        <span className="font-bold text-gray-800 tracking-wide text-[15px]">Email: </span>
                        <span className="text-gray-600 text-sm">{profile.email}</span>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-sm shadow-sm border border-gray-200">
                <div className="border-b border-gray-200 px-6 py-4 flex items-center space-x-2 text-gray-700">
                    <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                    <h2 className="font-semibold text-[15px] tracking-wide">Profile</h2>
                </div>

                <div className="p-6">
                    <div className="mb-6">
                        <label className="block text-sm font-bold text-gray-800 mb-2">Profile</label>
                        <div className="w-24 h-24 rounded border border-gray-300 bg-gray-50 flex items-center justify-center p-2 mb-2">
                            <img src="https://cdn-icons-png.flaticon.com/512/387/387561.png" alt="preview" className="max-h-full opacity-80" />
                        </div>
                        <input type="file" className="block w-full text-sm text-gray-500 bg-white border border-gray-300 rounded-sm cursor-pointer file:mr-4 file:py-1 file:px-4 file:border-r file:border-t-0 file:border-b-0 file:border-l-0 file:border-gray-300 file:bg-gray-100 file:text-black file:text-xs file:font-semibold" />
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-800 mb-2" htmlFor="firstName">First Name</label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={profile.firstName}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm text-gray-600 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-800 mb-2" htmlFor="lastName">Last Name</label>
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                value={profile.lastName}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm text-gray-600 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-800 mb-2" htmlFor="userName">UserName</label>
                            <input
                                type="text"
                                id="userName"
                                name="userName"
                                value={profile.userName}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm text-gray-600 transition-colors"
                            />
                        </div>
                        <div className="pt-4">
                            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-sm text-sm transition-colors shadow-sm">
                                Update Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
