import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { requireAdminAuth } from '../utils/adminAuth'
import AdminNavbar from './AdminNavbar'
import { listLostItems, deleteLostItem, markLostItemReturned } from '../api/client'

const ManageLostItems = () => {
    const navigate = useNavigate()
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!requireAdminAuth(navigate)) return
        fetchItems()
    }, [navigate])

    const fetchItems = async () => {
        setLoading(true)
        setError(null)
        try {
            const data = await listLostItems()
            const list = Array.isArray(data) ? data : (data.data || [])
            setItems(list)
        } catch (err) {
            console.error('Failed to fetch lost items:', err)
            setError('Failed to load items. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return

        try {
            await deleteLostItem(id)
            setItems(prev => prev.filter(item => item.id !== id))
        } catch (err) {
            console.error('Failed to delete item:', err)
            alert('Failed to delete item. Please try again.')
        }
    }

    const handleMarkReturned = async (id) => {
        if (!window.confirm('Mark this item as RETURNED?')) return

        try {
            await markLostItemReturned(id)
            // Refresh the list
            fetchItems()
        } catch (err) {
            console.error('Failed to mark as returned:', err)
            alert('Failed to update status. Please try again.')
        }
    }

    const getStatusBadge = (status) => {
        const statusLower = (status || '').toLowerCase()
        if (statusLower === 'returned') {
            return <span className="px-2 py-1 text-xs font-bold rounded-full bg-[#155724] text-white">RETURNED</span>
        }
        return <span className="px-2 py-1 text-xs font-bold rounded-full bg-[#b30000] text-white">LOST</span>
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminNavbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-[var(--color-text-neutral)] mb-2">Manage Lost Items</h1>
                        <p className="text-[var(--color-text-subtle)]">View and manage all lost items</p>
                    </div>
                    <button
                        onClick={fetchItems}
                        className="flex items-center space-x-2 bg-[var(--color-primary)] hover:bg-[var(--color-hover)] text-white px-4 py-2 rounded-lg font-medium transition-colors"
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
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)]"></div>
                        <p className="mt-4 text-[var(--color-text-subtle)]">Loading items...</p>
                    </div>
                )}

                {/* Table */}
                {!loading && items.length === 0 && (
                    <div className="bg-white rounded-xl shadow-md p-12 text-center">
                        <p className="text-[var(--color-text-subtle)]">No lost items found.</p>
                    </div>
                )}

                {!loading && items.length > 0 && (
                    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-[var(--color-border)]">
                        {/* Desktop Table */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-[var(--color-border)]">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Location</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Date Lost</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-[var(--color-text-neutral)] uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-[var(--color-border)]">
                                    {items.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[var(--color-text-neutral)]">
                                                #{item.id}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-neutral)]">
                                                {item.title || item.name}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-subtle)]">
                                                {item.location}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-subtle)]">
                                                {item.date}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {getStatusBadge(item.status)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                                {(!item.status || item.status.toLowerCase() !== 'returned') && (
                                                    <button
                                                        onClick={() => handleMarkReturned(item.id)}
                                                        className="inline-flex items-center px-3 py-1.5 bg-[#155724] hover:bg-[#0d3d1a] text-white rounded-md text-xs font-medium transition-colors"
                                                    >
                                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                        </svg>
                                                        Mark Returned
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleDelete(item.id)}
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
                            {items.map((item) => (
                                <div key={item.id} className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-bold text-[var(--color-text-neutral)]">{item.title || item.name}</p>
                                            <p className="text-xs text-[var(--color-text-subtle)]">ID: #{item.id}</p>
                                        </div>
                                        {getStatusBadge(item.status)}
                                    </div>
                                    <div className="text-sm text-[var(--color-text-subtle)] space-y-1">
                                        <p>📍 {item.location}</p>
                                        <p>📅 {item.date}</p>
                                    </div>
                                    <div className="flex space-x-2">
                                        {(!item.status || item.status.toLowerCase() !== 'returned') && (
                                            <button
                                                onClick={() => handleMarkReturned(item.id)}
                                                className="flex-1 bg-[#155724] hover:bg-[#0d3d1a] text-white px-3 py-2 rounded-md text-xs font-medium"
                                            >
                                                Mark Returned
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-xs font-medium"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ManageLostItems
