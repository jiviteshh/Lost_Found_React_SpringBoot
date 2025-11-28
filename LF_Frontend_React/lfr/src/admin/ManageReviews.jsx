import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { requireAdminAuth } from '../utils/adminAuth'
import AdminNavbar from './AdminNavbar'
import { listExperiences, deleteExperience } from '../api/client'

const ManageReviews = () => {
    const navigate = useNavigate()
    const [reviews, setReviews] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!requireAdminAuth(navigate)) return
        fetchReviews()
    }, [navigate])

    const fetchReviews = async () => {
        setLoading(true)
        setError(null)
        try {
            const data = await listExperiences()
            let list = Array.isArray(data) ? data : (data.data || [])

            // Map to consistent format
            list = list.map(item => ({
                id: item.id,
                name: item.userName || item.name,
                status: (item.status || '').toLowerCase(),
                rating: item.rating,
                message: item.feedback || item.message,
                date: item.recoveryDate || item.date
            }))

            setReviews(list)
        } catch (err) {
            console.error('Failed to fetch reviews:', err)
            setError('Failed to load reviews. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this review?')) return

        try {
            await deleteExperience(id)
            setReviews(prev => prev.filter(review => review.id !== id))
        } catch (err) {
            console.error('Failed to delete review:', err)
            alert('Failed to delete review. Please try again.')
        }
    }

    const renderStars = (rating) => {
        return (
            <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                    <span key={i}>{i < rating ? '★' : '☆'}</span>
                ))}
            </div>
        )
    }

    const getStatusBadge = (status) => {
        if (status === 'lost') {
            return <span className="px-2 py-1 text-xs font-bold rounded-full bg-[#b30000] text-white uppercase">LOST</span>
        }
        return <span className="px-2 py-1 text-xs font-bold rounded-full bg-[#417690] text-white uppercase">FOUND</span>
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminNavbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-[var(--color-text-neutral)] mb-2">Manage Reviews</h1>
                        <p className="text-[var(--color-text-subtle)]">View and manage user experience reviews</p>
                    </div>
                    <button
                        onClick={fetchReviews}
                        className="flex items-center space-x-2 bg-[#f59e0b] hover:bg-[#d97706] text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span>Refresh</span>
                    </button>
                </div>

                {/* Error */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#f59e0b]"></div>
                        <p className="mt-4 text-[var(--color-text-subtle)]">Loading reviews...</p>
                    </div>
                )}

                {/* Table */}
                {!loading && reviews.length === 0 && (
                    <div className="bg-white rounded-xl shadow-md p-12 text-center">
                        <p className="text-[var(--color-text-subtle)]">No reviews found.</p>
                    </div>
                )}

                {!loading && reviews.length > 0 && (
                    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-[var(--color-border)]">
                        {/* Desktop Table */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-[var(--color-border)]">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">User Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Rating</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Review Message</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-[var(--color-border)]">
                                    {reviews.map((review) => (
                                        <tr key={review.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[var(--color-text-neutral)]">
                                                #{review.id}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-neutral)]">
                                                {review.name}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {renderStars(review.rating)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {getStatusBadge(review.status)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-[var(--color-text-subtle)] max-w-md truncate">
                                                {review.message}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-subtle)]">
                                                {review.date}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button
                                                    onClick={() => handleDelete(review.id)}
                                                    className="inline-flex items-center px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-md text-xs font-medium transition-colors"
                                                >
                                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Cards */}
                        <div className="md:hidden divide-y divide-[var(--color-border)]">
                            {reviews.map((review) => (
                                <div key={review.id} className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-bold text-[var(--color-text-neutral)]">{review.name}</p>
                                            <p className="text-xs text-[var(--color-text-subtle)]">ID: #{review.id}</p>
                                        </div>
                                        {getStatusBadge(review.status)}
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        {renderStars(review.rating)}
                                        <span className="text-xs text-[var(--color-text-subtle)]">({review.rating}/5)</span>
                                    </div>
                                    <p className="text-sm text-[var(--color-text-subtle)]">{review.message}</p>
                                    <p className="text-xs text-[var(--color-text-subtle)]">📅 {review.date}</p>
                                    <button
                                        onClick={() => handleDelete(review.id)}
                                        className="w-full bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-xs font-medium"
                                    >
                                        Delete Review
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ManageReviews
