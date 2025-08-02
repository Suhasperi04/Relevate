import React, { useState, useEffect } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2, Menu, X, Briefcase, Home, Search, Building } from 'lucide-react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }

    const isActive = (path) => location.pathname === path;

    const NavLink = ({ to, children, icon: Icon }) => (
        <Link 
            to={to}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isActive(to) 
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-purple-600'
            }`}
        >
            {Icon && <Icon className="w-4 h-4" />}
            {children}
        </Link>
    );

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled 
                ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
                : 'bg-white'
        }`}>
            <div className='max-w-7xl mx-auto px-4'>
                <div className='flex items-center justify-between h-16'>
                    {/* Logo */}
                    <Link to="/" className='flex items-center gap-2 group'>
                        <div className='w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                            <Briefcase className='w-6 h-6 text-white' />
                        </div>
                        <div>
                            <h1 className='text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent'>
                                Job<span className='bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent'>Portal</span>
                            </h1>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className='hidden md:flex items-center gap-8'>
                        <div className='flex items-center gap-2'>
                            {user && user.role === 'recruiter' ? (
                                <>
                                    <NavLink to="/admin/companies" icon={Building}>Companies</NavLink>
                                    <NavLink to="/admin/jobs" icon={Briefcase}>Jobs</NavLink>
                                </>
                            ) : (
                                <>
                                    <NavLink to="/" icon={Home}>Home</NavLink>
                                    <NavLink to="/jobs" icon={Briefcase}>Jobs</NavLink>
                                    <NavLink to="/browse" icon={Search}>Browse</NavLink>
                                </>
                            )}
                        </div>

                        {/* Auth Buttons / User Menu */}
                        {!user ? (
                            <div className='flex items-center gap-3'>
                                <Link to="/login">
                                    <Button variant="outline" className="px-6 py-2 rounded-lg border-2 border-gray-200 hover:border-purple-500 hover:text-purple-600 transition-all duration-300">
                                        Login
                                    </Button>
                                </Link>
                                <Link to="/signup">
                                    <Button className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
                                        Sign Up
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer ring-2 ring-gray-200 hover:ring-purple-500 transition-all duration-300">
                                        <AvatarImage src={user?.profilePhoto} alt={user?.fullname} />
                                    </Avatar>
                                </PopoverTrigger>
                                <PopoverContent className="w-80 p-6 border-2 border-gray-100 shadow-xl">
                                    <div className='space-y-4'>
                                        <div className='flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl'>
                                            <Avatar className="w-12 h-12 ring-2 ring-purple-200">
                                                <AvatarImage src={user?.profilePhoto} alt={user?.fullname} />
                                            </Avatar>
                                            <div>
                                                <h4 className='font-semibold text-gray-800'>{user?.fullname}</h4>
                                                <p className='text-sm text-gray-600 capitalize'>{user?.role}</p>
                                                {user?.bio && (
                                                    <p className='text-xs text-gray-500 mt-1 line-clamp-2'>{user?.bio}</p>
                                                )}
                                            </div>
                                        </div>
                                        
                                        <div className='space-y-2'>
                                            {user && user.role === 'student' && (
                                                <Button 
                                                    variant="ghost" 
                                                    className="w-full justify-start gap-3 text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                                                    onClick={() => navigate("/profile")}
                                                >
                                                    <User2 className="w-4 h-4" />
                                                    View Profile
                                                </Button>
                                            )}
                                            <Button 
                                                variant="ghost" 
                                                className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                onClick={logoutHandler}
                                            >
                                                <LogOut className="w-4 h-4" />
                                                Logout
                                            </Button>
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className='md:hidden'>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-700 hover:text-purple-600"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className='md:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-md'>
                        <div className='space-y-3'>
                            {user && user.role === 'recruiter' ? (
                                <>
                                    <NavLink to="/admin/companies" icon={Building}>Companies</NavLink>
                                    <NavLink to="/admin/jobs" icon={Briefcase}>Jobs</NavLink>
                                </>
                            ) : (
                                <>
                                    <NavLink to="/" icon={Home}>Home</NavLink>
                                    <NavLink to="/jobs" icon={Briefcase}>Jobs</NavLink>
                                    <NavLink to="/browse" icon={Search}>Browse</NavLink>
                                </>
                            )}
                            
                            {!user ? (
                                <div className='flex flex-col gap-3 pt-4 border-t border-gray-200'>
                                    <Link to="/login">
                                        <Button variant="outline" className="w-full justify-center">
                                            Login
                                        </Button>
                                    </Link>
                                    <Link to="/signup">
                                        <Button className="w-full justify-center bg-gradient-to-r from-purple-600 to-blue-600">
                                            Sign Up
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className='pt-4 border-t border-gray-200'>
                                    <div className='flex items-center gap-3 p-3 bg-gray-50 rounded-lg mb-3'>
                                        <Avatar className="w-10 h-10">
                                            <AvatarImage src={user?.profilePhoto} alt={user?.fullname} />
                                        </Avatar>
                                        <div>
                                            <p className='font-medium text-gray-800'>{user?.fullname}</p>
                                            <p className='text-sm text-gray-600 capitalize'>{user?.role}</p>
                                        </div>
                                    </div>
                                    {user && user.role === 'student' && (
                                        <Button 
                                            variant="ghost" 
                                            className="w-full justify-start gap-3 mb-2"
                                            onClick={() => {
                                                navigate("/profile");
                                                setIsMobileMenuOpen(false);
                                            }}
                                        >
                                            <User2 className="w-4 h-4" />
                                            View Profile
                                        </Button>
                                    )}
                                    <Button 
                                        variant="ghost" 
                                        className="w-full justify-start gap-3 text-red-600"
                                        onClick={logoutHandler}
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Logout
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navbar