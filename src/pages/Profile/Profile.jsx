import React, { useContext, useState } from 'react';
import { MdEmail, MdEdit, MdArrowBack } from 'react-icons/md';
import { Link } from 'react-router';
import { AuthContext } from '../../context/AuthContext';

const Profile = () => {

    const {user} = useContext(AuthContext)
    const [profile] = useState({
        name: `${user?.displayName}`,
        email: `${user?.email}`,
        image: `${user?.photoURL}`
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-6">
            <div className="w-full max-w-xl">
                {/* Main Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    {/* Header Background */}
                    <div className="h-40 bg-[#6679E0] relative">
                        <div className="absolute inset-0 bg-black opacity-10"></div>
                        <div className="absolute top-4 left-4">
                            <Link to='/dashboard'>
                            
                            
                             <button className="bg-white/20 backdrop-blur-md cursor-pointer p-2 rounded-full hover:bg-white/30 transition-all">
                                <MdArrowBack className="w-5 h-5 text-white" />
                            </button>
                            </Link>
                        </div>
                        <div className="absolute top-4 right-4">
                            <button className="bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/30 transition-all">
                                <MdEdit className="w-5 h-5 text-white" />
                            </button>
                        </div>
                    </div>

                    {/* Profile Image */}
                    <div className="relative px-8">
                        <div className="absolute -top-20">
                            <div className="relative">
                                <img 
                                    src={profile.image}
                                    alt={profile.name}
                                    className="w-40 h-40 rounded-3xl border-8 border-white shadow-xl object-cover"
                                />
                                <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
                            </div>
                        </div>
                    </div>

                    {/* Profile Info */}
                    <div className="pt-24 px-8 pb-8">
                        <div className="mb-6">
                            <h1 className="text-4xl font-bold bg-[#6679E0] bg-clip-text text-transparent mb-2">
                                {profile.name}
                            </h1>
                        </div>

                        {/* Email Card */}
                        <div className="group bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-5 hover:shadow-lg transition-all cursor-pointer border border-indigo-100">
                            <div className="flex items-center gap-4">
                                <div className="bg-white p-4 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                                    <MdEmail className="w-6 h-6 text-indigo-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">Email Address</p>
                                    <p className="text-gray-800 font-medium text-lg">{profile.email}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;