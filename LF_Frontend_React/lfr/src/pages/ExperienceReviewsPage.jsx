import { useState, useEffect } from "react"
import { uploadFile, submitExperience, listExperiences } from "../api/client"

const ExperienceReviewsPage = () => {

    const [reviews, setReviews] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState("all") // all | lost | found

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        status: "lost",
        rating: 5,
        message: "",
        date: "",
        photo: null,
    })
    const [photoPreview, setPhotoPreview] = useState(null)
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        fetchReviews()
    }, [])

    const fetchReviews = async () => {
        setLoading(true)
        try {
            const data = await listExperiences()
            let list = Array.isArray(data) ? data : (data.data || [])

            list = list.map(item => ({
                id: item.id,
                name: item.userName || item.name,
                status: (item.status || "").toLowerCase(),
                rating: item.rating,
                message: item.feedback || item.message,
                date: item.recoveryDate || item.date,
                photoUrl: item.photoUrl ?
                    (item.photoUrl.startsWith("http")
                        ? item.photoUrl
                        : `http://localhost:8080/api/files/download/${item.photoUrl}`)
                    : null
            }))

            // Sort newest first
            list.sort((a, b) => new Date(b.date) - new Date(a.date))

            setReviews(list)

        } catch (err) {
            console.error("Failed to load reviews", err)
            setReviews([])
        } finally {
            setLoading(false)
        }
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handlePhotoChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setFormData(prev => ({ ...prev, photo: file }))
            setPhotoPreview(URL.createObjectURL(file))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)

        try {
            let photoUrl = null

            if (formData.photo) {
                const fd = new FormData()
                fd.append("file", formData.photo)
                const res = await uploadFile(fd)
                photoUrl = res?.data?.imageUrl || res?.imageUrl || null
            }

            const payload = {
                userName: formData.name,
                status: formData.status.toUpperCase(), // LOST / FOUND
                rating: formData.rating,
                feedback: formData.message,
                recoveryDate: formData.date,
                photoUrl
            }

            await submitExperience(payload)
            alert("Thank you for sharing your experience!")

            setFormData({
                name: "",
                status: "lost",
                rating: 5,
                message: "",
                date: "",
                photo: null,
            })
            setPhotoPreview(null)

            fetchReviews()

        } catch (err) {
            console.error("Submit failed", err)
            alert("Failed to submit review. Please try again.")
        } finally {
            setSubmitting(false)
        }
    }

    const filteredReviews = reviews.filter(r => {
        if (filter === "all") return true
        return r.status.toLowerCase() === filter
    })

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">

            <h1 className="text-3xl font-bold text-[var(--color-primary)] text-center mb-8">
                Community Experiences
            </h1>

            <div className="grid lg:grid-cols-3 gap-8">

                {/* --- Left: Form --- */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-xl shadow-lg p-6 border sticky top-24">

                        <h2 className="text-xl font-bold mb-4 text-[var(--color-text-neutral)]">
                            Share Your Story
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            <div>
                                <label className="block text-sm font-semibold mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full p-2 border rounded"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-1">Recovery Status</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleInputChange}
                                    className="w-full p-2 border rounded"
                                >
                                    <option value="lost">Lost Item</option>
                                    <option value="found">Found Item</option>
                                </select>
                            </div>

                            {/* Rating */}
                            <div>
                                <label className="block text-sm font-semibold mb-1">Rating</label>
                                <div className="flex space-x-2">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                                            className={`text-2xl ${star <= formData.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-sm font-semibold mb-1">Feedback</label>
                                <textarea
                                    name="message"
                                    required
                                    maxLength={200}
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows="4"
                                    className="w-full p-2 border rounded resize-none"
                                    placeholder="Share your experience..."
                                ></textarea>
                                <p className="text-xs text-right text-gray-400">
                                    {formData.message.length}/200
                                </p>
                            </div>

                            {/* Date */}
                            <div>
                                <label className="block text-sm font-semibold mb-1">Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    required
                                    value={formData.date}
                                    onChange={handleInputChange}
                                    className="w-full p-2 border rounded"
                                />
                            </div>

                            {/* Photo */}
                            <div>
                                <label className="block text-sm font-semibold mb-1">Photo (Optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoChange}
                                    className="w-full text-sm text-gray-500"
                                />
                                {photoPreview && (
                                    <img src={photoPreview} className="mt-2 h-20 w-20 rounded-lg object-cover" />
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full btn-primary disabled:opacity-50"
                            >
                                {submitting ? "Submitting..." : "Submit Review"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* --- Right Column: Reviews --- */}
                <div className="lg:col-span-2">

                    {/* Filter buttons */}
                    <div className="flex space-x-4 mb-6 overflow-x-auto">
                        {["all", "lost", "found"].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-full font-bold capitalize text-sm ${filter === f
                                        ? "bg-[var(--color-primary)] text-white"
                                        : "bg-white border text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    {/* Reviews */}
                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="bg-white p-6 rounded-xl shadow animate-pulse">
                                    <div className="h-4 bg-gray-200 mb-4 w-1/4 rounded"></div>
                                    <div className="h-4 bg-gray-200 mb-2 w-3/4 rounded"></div>
                                    <div className="h-4 bg-gray-200 w-1/2 rounded"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {filteredReviews.length === 0 ? (
                                <p className="text-center text-gray-500 py-10">No reviews found.</p>
                            ) : (
                                filteredReviews.map(review => (
                                    <div
                                        key={review.id}
                                        className="bg-white rounded-xl border p-6 shadow-sm flex flex-col sm:flex-row gap-6 hover:shadow-md transition"
                                    >
                                        {/* User Photo */}
                                        <div className="flex-shrink-0">
                                            {review.photoUrl ? (
                                                <img
                                                    src={review.photoUrl}
                                                    alt={review.name}
                                                    className="w-16 h-16 rounded-full object-cover border"
                                                />
                                            ) : (
                                                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-xl font-bold text-gray-400">
                                                    {review.name?.charAt(0)}
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-bold text-lg text-[var(--color-text-neutral)]">{review.name}</h3>
                                                    <p className="text-xs text-gray-400">{review.date}</p>
                                                </div>

                                                <span className={`px-3 py-1 text-xs font-bold rounded-full text-white uppercase ${review.status === "lost"
                                                        ? "bg-[var(--color-primary)]"
                                                        : "bg-[var(--color-success-text)]"
                                                    }`}>
                                                    {review.status}
                                                </span>
                                            </div>

                                            <div className="flex text-yellow-400 my-2">
                                                {[...Array(5)].map((_, i) => (
                                                    <span key={i}>{i < review.rating ? "★" : "☆"}</span>
                                                ))}
                                            </div>

                                            <p className="text-sm text-[var(--color-text-body)] leading-relaxed">
                                                {review.message}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                </div>
            </div>
        </div>
    )
}

export default ExperienceReviewsPage
