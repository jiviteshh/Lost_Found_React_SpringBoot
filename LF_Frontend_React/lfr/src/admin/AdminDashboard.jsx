import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { requireAdminAuth } from '../utils/adminAuth'
import AdminNavbar from './AdminNavbar'
import { listLostItems, listFoundItems, listExperiences } from '../api/client'

const AdminDashboard = () => {
    const navigate = useNavigate()
    const [metrics, setMetrics] = useState({
        totalLost: 0,
        totalFound: 0,
        totalReturned: 0,
        totalReviews: 0
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!requireAdminAuth(navigate)) return

        fetchMetrics()
    }, [navigate])

    const fetchMetrics = async () => {
        setLoading(true)
        try {
            const [lostData, foundData, reviewsData] = await Promise.all([
                listLostItems(),
                listFoundItems(),
                listExperiences()
            ])

            const lostItems = Array.isArray(lostData) ? lostData : (lostData.data || [])
            const foundItems = Array.isArray(foundData) ? foundData : (foundData.data || [])
            const reviews = Array.isArray(reviewsData) ? reviewsData : (reviewsData.data || [])

            // Count returned items (assuming status field exists)
            const returnedCount = [...lostItems, ...foundItems].filter(
                item => item.status?.toLowerCase() === 'returned'
            ).length

            setMetrics({
                totalLost: lostItems.length,
                totalFound: foundItems.length,
                totalReturned: returnedCount,
                totalReviews: reviews.length
            })
        } catch (error) {
            console.error('Failed to fetch metrics:', error)
        } finally {
            setLoading(false)
        }
    }

    const MetricCard = ({ title, value, icon, color, bgColor }) => (
        <div className="bg-white rounded-xl shadow-md p-6 border border-[var(--color-border)] hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-[var(--color-text-subtle)] mb-1">{title}</p>
                    <p className="text-3xl font-bold" style={{ color }}>{loading ? '...' : value}</p>
                </div>
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: bgColor }}>
                    {icon}
                </div>
            </div>
        </div>
    )

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminNavbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-[var(--color-text-neutral)] mb-2">Dashboard</h1>
                    <p className="text-[var(--color-text-subtle)]">Overview of Lost & Found Portal</p>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <MetricCard
                        title="Total Lost Items"
                        value={metrics.totalLost}
                        color="#b30000"
                        bgColor="#fee"
                        icon={
                            <svg className="w-8 h-8 text-[#b30000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        }
                    />

                    <MetricCard
                        title="Total Found Items"
                        value={metrics.totalFound}
                        color="#417690"
                        bgColor="#e0f2f7"
                        icon={
                            <svg className="w-8 h-8 text-[#417690]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        }
                    />

                    <MetricCard
                        title="Returned Items"
                        value={metrics.totalReturned}
                        color="#155724"
                        bgColor="#d4edda"
                        icon={
                            <svg className="w-8 h-8 text-[#155724]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                        }
                    />

                    <MetricCard
                        title="Total Reviews"
                        value={metrics.totalReviews}
                        color="#f59e0b"
                        bgColor="#fef3c7"
                        icon={
                            <svg className="w-8 h-8 text-[#f59e0b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                        }
                    />
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl shadow-md p-6 border border-[var(--color-border)]">
                    <h2 className="text-xl font-bold text-[var(--color-text-neutral)] mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button
                            onClick={() => navigate('/admin/lost-items')}
                            className="flex items-center justify-center space-x-2 bg-[#b30000] hover:bg-[#800000] text-white px-6 py-3 rounded-lg font-medium transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            <span>Manage Lost Items</span>
                        </button>

                        <button
                            onClick={() => navigate('/admin/found-items')}
                            className="flex items-center justify-center space-x-2 bg-[#417690] hover:bg-[#2d5469] text-white px-6 py-3 rounded-lg font-medium transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Manage Found Items</span>
                        </button>

                        <button
                            onClick={() => navigate('/admin/reviews')}
                            className="flex items-center justify-center space-x-2 bg-[#f59e0b] hover:bg-[#d97706] text-white px-6 py-3 rounded-lg font-medium transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                            <span>Manage Reviews</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard
