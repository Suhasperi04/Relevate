import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search, Briefcase, Users, TrendingUp, ArrowRight } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            searchJobHandler();
        }
    }

    return (
        <div className='relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50'>
            {/* Background decoration */}
            <div className='absolute inset-0'>
                <div className='absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob'></div>
                <div className='absolute top-40 right-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000'></div>
                <div className='absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000'></div>
            </div>

            <div className='relative text-center px-4 py-20'>
                <div className='flex flex-col gap-8 max-w-4xl mx-auto'>
                    {/* Badge */}
                    <div className='flex justify-center'>
                        <span className='inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 font-semibold text-sm border border-purple-200 shadow-sm'>
                            <TrendingUp className='w-4 h-4' />
                            #1 Job Portal Platform
                        </span>
                    </div>

                    {/* Main Heading */}
                    <div className='space-y-6'>
                        <h1 className='text-5xl md:text-7xl font-bold leading-tight'>
                            Find Your
                            <span className='block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent'>
                                Dream Job
                            </span>
                            Today
                        </h1>
                        <p className='text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed'>
                            Connect with top companies and discover opportunities that match your skills and aspirations. 
                            Your next career move starts here.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className='flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto'>
                        <div className='flex-1 relative'>
                            <Search className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
                            <input
                                type="text"
                                placeholder='Search for jobs, companies, or skills...'
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyPress={handleKeyPress}
                                className='w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-all duration-300 shadow-sm hover:shadow-md'
                            />
                        </div>
                        <Button 
                            onClick={searchJobHandler} 
                            className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                            <Search className='w-5 h-5 mr-2' />
                            Search Jobs
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-16'>
                        <div className='text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300'>
                            <div className='w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                                <Briefcase className='w-8 h-8 text-purple-600' />
                            </div>
                            <h3 className='text-2xl font-bold text-gray-800 mb-2'>10,000+</h3>
                            <p className='text-gray-600'>Active Jobs</p>
                        </div>
                        <div className='text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300'>
                            <div className='w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                                <Users className='w-8 h-8 text-blue-600' />
                            </div>
                            <h3 className='text-2xl font-bold text-gray-800 mb-2'>500+</h3>
                            <p className='text-gray-600'>Companies</p>
                        </div>
                        <div className='text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300'>
                            <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                                <TrendingUp className='w-8 h-8 text-green-600' />
                            </div>
                            <h3 className='text-2xl font-bold text-gray-800 mb-2'>95%</h3>
                            <p className='text-gray-600'>Success Rate</p>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className='mt-12'>
                        <Button 
                            onClick={() => navigate("/browse")}
                            variant="outline" 
                            className="group px-8 py-4 rounded-xl border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                            Browse All Jobs
                            <ArrowRight className='w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300' />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroSection