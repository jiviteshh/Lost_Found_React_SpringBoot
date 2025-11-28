import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAdmin, isAdminLoggedIn } from '../utils/adminAuth'

const AdminLogin = () => {
    const navigate = useNavigate()
    const [credentials, setCredentials] = useState({
        username: '',
        password: ''
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        // Redirect if already logged in
        if (isAdminLoggedIn()) {
            navigate('/admin/dashboard')
        }
    }, [navigate])

    const handleChange = (e) => {
        const { name, value } = e.target
        setCredentials(prev => ({ ...prev, [name]: value }))
        setError('')
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        // Simulate slight delay for better UX
        setTimeout(() => {
            const success = loginAdmin(credentials.username, credentials.password)

            if (success) {
                navigate('/admin/dashboard')
            } else {
                setError('Invalid username or password')
                setLoading(false)
            }
        }, 500)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-100 flex items-center justify-center px-4">
            <div className="max-w-md w-full">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--color-primary)] rounded-full mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-[var(--color-text-neutral)] mb-2">Admin Portal</h1>
                    <p className="text-[var(--color-text-subtle)]">Lost & Found Management System</p>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-xl shadow-lg p-8 border border-[var(--color-border)]">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Username */}
                        <div>
                            <label className="block text-sm font-semibold text-[var(--color-text-neutral)] mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                name="username"
                                value={credentials.username}
                                onChange={handleChange}
                                required
                                className="w-full p-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-red-100 transition"
                                placeholder="Enter username"
                                autoComplete="username"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-semibold text-[var(--color-text-neutral)] mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={credentials.password}
                                onChange={handleChange}
                                required
                                className="w-full p-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-red-100 transition"
                                placeholder="Enter password"
                                autoComplete="current-password"
                            />
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>

                    {/* Hint */}
                    <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
                        <p className="text-xs text-center text-[var(--color-text-subtle)]">
                            🔒 Authorized access only
                        </p>
                    </div>
                </div>

                {/* Back to Home */}
                <div className="text-center mt-6">
                    <button
                        onClick={() => navigate('/')}
                        className="text-[var(--color-primary)] hover:underline text-sm font-medium"
                    >
                        ← Back to Home
                    </button>
                </div>
            </div>
        </div>
    )
}

export default AdminLogin
