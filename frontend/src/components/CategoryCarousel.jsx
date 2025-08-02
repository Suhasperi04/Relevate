import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Button } from './ui/button';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';
import { Code, Palette, Database, Smartphone, Globe, Cpu } from 'lucide-react';

const categories = [
    { name: "Frontend Developer", icon: Code, color: "from-blue-500 to-cyan-500" },
    { name: "Backend Developer", icon: Database, color: "from-green-500 to-emerald-500" },
    { name: "Full Stack Developer", icon: Globe, color: "from-purple-500 to-pink-500" },
    { name: "Mobile Developer", icon: Smartphone, color: "from-orange-500 to-red-500" },
    { name: "UI/UX Designer", icon: Palette, color: "from-pink-500 to-rose-500" },
    { name: "Data Scientist", icon: Cpu, color: "from-indigo-500 to-purple-500" }
];

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const searchJobHandler = (categoryName) => {
        dispatch(setSearchedQuery(categoryName));
        navigate("/browse");
    }

    return (
        <div className='py-20 bg-gradient-to-b from-white to-gray-50'>
            <div className='max-w-7xl mx-auto px-4'>
                <div className='text-center mb-16'>
                    <h2 className='text-4xl font-bold text-gray-800 mb-4'>
                        Explore by <span className='bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent'>Category</span>
                    </h2>
                    <p className='text-xl text-gray-600 max-w-2xl mx-auto'>
                        Discover opportunities in your field of expertise. Browse jobs by category and find the perfect match for your skills.
                    </p>
                </div>

                <Carousel className="w-full max-w-6xl mx-auto">
                    <CarouselContent className="-ml-2 md:-ml-4">
                        {categories.map((category, index) => {
                            const IconComponent = category.icon;
                            return (
                                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                                    <div 
                                        onClick={() => searchJobHandler(category.name)}
                                        className="group cursor-pointer"
                                    >
                                        <div className="relative p-8 rounded-2xl bg-white border-2 border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:border-purple-200">
                                            {/* Background gradient */}
                                            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                                            
                                            <div className="relative">
                                                {/* Icon */}
                                                <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                                    <IconComponent className="w-8 h-8 text-white" />
                                                </div>
                                                
                                                {/* Category name */}
                                                <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                                                    {category.name}
                                                </h3>
                                                
                                                {/* Description */}
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    Explore opportunities in {category.name.toLowerCase()} roles and advance your career.
                                                </p>
                                                
                                                {/* Arrow indicator */}
                                                <div className="mt-4 flex items-center text-purple-600 font-medium text-sm group-hover:translate-x-1 transition-transform duration-300">
                                                    Browse Jobs
                                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CarouselItem>
                            );
                        })}
                    </CarouselContent>
                    <CarouselPrevious className="left-4 bg-white border-2 border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition-all duration-300" />
                    <CarouselNext className="right-4 bg-white border-2 border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition-all duration-300" />
                </Carousel>

                {/* View all categories button */}
                <div className='text-center mt-12'>
                    <Button 
                        onClick={() => navigate("/browse")}
                        variant="outline" 
                        className="px-8 py-3 rounded-xl border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                        View All Categories
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default CategoryCarousel