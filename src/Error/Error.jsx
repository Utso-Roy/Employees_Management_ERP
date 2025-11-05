import React from 'react';
import { MdError, MdHome, MdRefresh, MdArrowBack } from 'react-icons/md';

const Error = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Animated background circles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
            </div>

            <div className="max-w-2xl w-full relative z-10">
                {/* Error card */}
                <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
                    {/* Icon */}
                    <div className="flex justify-center mb-6">
                        <div className="relative">
                            <div className="absolute inset-0 bg-red-500 rounded-full blur-xl opacity-40 animate-pulse"></div>
                            <div className="relative bg-gradient-to-br from-red-400 to-red-600 rounded-full p-4">
                                <MdError className="w-16 h-16 text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Error code */}
                    <div className="text-center mb-4">
                        <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-[#6679E0] via-blue-500 to-indigo-600 bg-clip-text text-transparent mb-2">
                            404
                        </h1>
                        <div className="h-1 w-24 bg-gradient-to-r from-[#6679E0] to-indigo-500 mx-auto rounded-full"></div>
                    </div>

                    {/* Error message */}
                    <div className="text-center mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                            Oops! Page Not Found
                        </h2>
                        <p className="text-gray-600 text-lg">
                            The page you're looking for seems to have wandered off into the digital void.
                        </p>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button 
                            onClick={() => window.history.back()}
                            className="group flex cursor-pointer items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all duration-300 border border-gray-300 hover:border-gray-400"
                        >
                            <MdArrowBack className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            Go Back
                        </button>
                        
                        <button 
                            onClick={() => window.location.reload()}
                            className="group cursor-pointer flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all duration-300 border border-gray-300 hover:border-gray-400"
                        >
                            <MdRefresh className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                            Refresh
                        </button>
                        
                        <button 
                            onClick={() => window.location.href = '/dashboard'}
                            className="group cursor-pointer flex items-center justify-center gap-2 px-6 py-3 bg-[#6679E0] hover:bg-[#5568CF] text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                            <MdHome className="w-5 h-5 group-hover:scale-110 transition-transform" />
                           Go To Dashboard
                        </button>
                    </div>

                    {/* Help text */}
                    <div className="mt-8 text-center">
                        <p className="text-gray-500 text-sm">
                            Need help? <a href="/contact" className="text-[#6679E0] hover:text-[#5568CF] underline transition-colors">Contact support</a>
                        </p>
                    </div>
                </div>

                {/* Error code bottom */}
                <div className="text-center mt-6 text-white/80 text-sm">
                    Error Code: 404 | Page Not Found
                </div>
            </div>
        </div>
    );
};

export default Error;