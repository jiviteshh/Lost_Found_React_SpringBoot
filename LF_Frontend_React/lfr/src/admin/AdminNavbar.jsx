import { Link, useLocation, useNavigate } from 'react-router-dom'
import { logoutAdmin } from '../utils/adminAuth'

const AdminNavbar = () => {
    const location = useLocation()
    const navigate = useNavigate()

    const isActive = (path) => {
        return location.pathname === path
            ? 'bg-white/20 text-white font-bold'
            : 'text-red-100 hover:text-white hover:bg-white/10'
    }

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            logoutAdmin()
            navigate('/admin/login')
        }
    }

    return (
        <nav className="bg-[var(--color-primary)] shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link to="/admin/dashboard" className="flex items-center space-x-2">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <span className="text-white text-xl font-bold">Admin Portal</span>
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-1">
                        <Link
                            to="/admin/dashboard"
                            className={`px-4 py-2 rounded-md text-sm transition-all ${isActive('/admin/dashboard')}`}
                        >
                            Dashboard
                        </Link>
                        <Link
                            to="/admin/lost-items"
                            className={`px-4 py-2 rounded-md text-sm transition-all ${isActive('/admin/lost-items')}`}
                        >
                            Lost Items
                        </Link>
                        <Link
                            to="/admin/found-items"
                            className={`px-4 py-2 rounded-md text-sm transition-all ${isActive('/admin/found-items')}`}
                        >
                            Found Items
                        </Link>
                        <Link
                            to="/admin/reviews"
                            className={`px-4 py-2 rounded-md text-sm transition-all ${isActive('/admin/reviews')}`}
                        >
                            Reviews
                        </Link>

                        {/* Logout Button */}
                        <button
                            onClick={handleLogout}
                            className="ml-4 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-md text-sm font-medium transition-all border border-white/30"
                        >
                            Logout
                        </button>
                    </div>

                    {/* Mobile Menu - Simplified */}
                    <div className="md:hidden">
                        <button
                            onClick={handleLogout}
                            className="text-white text-sm font-medium"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="md:hidden pb-3 flex space-x-2 overflow-x-auto">
                    <Link
                        to="/admin/dashboard"
                        className={`px-3 py-1.5 rounded-md text-xs whitespace-nowrap transition-all ${isActive('/admin/dashboard')}`}
                    >
                        Dashboard
                    </Link>
                    <Link
                        to="/admin/lost-items"
                        className={`px-3 py-1.5 rounded-md text-xs whitespace-nowrap transition-all ${isActive('/admin/lost-items')}`}
                    >
                        Lost Items
                    </Link>
                    <Link
                        to="/admin/found-items"
                        className={`px-3 py-1.5 rounded-md text-xs whitespace-nowrap transition-all ${isActive('/admin/found-items')}`}
                    >
                        Found Items
                    </Link>
                    <Link
                        to="/admin/reviews"
                        className={`px-3 py-1.5 rounded-md text-xs whitespace-nowrap transition-all ${isActive('/admin/reviews')}`}
                    >
                        Reviews
                    </Link>
                </div>
            </div>
        </nav>
    )
}

export default AdminNavbar
