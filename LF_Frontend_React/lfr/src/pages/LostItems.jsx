import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import { listLostItems, deleteLostItem } from "../api/client"

const LostItems = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    setLoading(true)

    listLostItems()
      .then((data) => {
        console.log("Lost items response:", data)
        const list = Array.isArray(data) ? data : (data.data || data.items || [])
        if (mounted) setItems(list)
      })
      .catch((err) => {
        console.error("Error loading lost items:", err)
        if (mounted) setItems([])
      })
      .finally(() => mounted && setLoading(false))

    return () => (mounted = false)
  }, [])

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await deleteLostItem(id)
        setItems((prev) => prev.filter((item) => item.id !== id))
      } catch (err) {
        console.error("Failed to delete item:", err)
        alert("Failed to delete item. Please try again.")
      }
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-primary)]">Lost Items</h1>
          <p className="text-[var(--color-text-subtle)] mt-2">
            Items reported lost by the community
          </p>
        </div>

        <Link to="/report-lost" className="btn-primary text-sm">
          + Report Lost
        </Link>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-[var(--color-text-subtle)]">Loading...</p>
      )}

      {/* Empty */}
      {!loading && items.length === 0 && (
        <p className="text-center text-[var(--color-text-neutral)]">
          No lost items reported.
        </p>
      )}

      {/* Lost Items Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {!loading &&
          items.map((item) => (
            <div
              key={item.id}
              className="relative border border-[var(--color-border)] rounded-xl p-5 shadow-sm bg-white flex flex-col"
            >
              <button
                onClick={() => handleDelete(item.id)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Delete Item"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              {/* Title */}
              <h3 className="text-xl font-bold text-[var(--color-text-neutral)] mb-2">
                {item.title || item.name}
              </h3>

              {/* Description */}
              <p className="text-[var(--color-text-subtle)] text-sm mb-4 whitespace-pre-wrap">
                {item.description}
              </p>

              {/* Image */}
              {item.imageUrl && (
                <div className="mb-4 rounded-lg overflow-hidden bg-gray-100 border border-[var(--color-border)]">
                  <img
                    src={item.imageUrl.startsWith('http') ? item.imageUrl : `http://localhost:8080/api/files/download/${item.imageUrl}`}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = "/placeholder.svg"
                    }}
                  />
                  <div className="badge badge-lost">LOST</div>
                </div>
              )}

              {/* Details */}
              <div className="space-y-2 mt-auto border-t border-[var(--color-border)] pt-4">

                {/* Location */}
                <div className="flex items-center text-sm text-[var(--color-text-subtle)]">
                  <svg
                    className="w-4 h-4 mr-2 text-[var(--color-primary)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {item.location}
                </div>

                {/* Date */}
                <div className="flex items-center text-sm text-[var(--color-text-subtle)]">
                  <svg
                    className="w-4 h-4 mr-2 text-[var(--color-primary)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {item.date}
                </div>

                {/* Contact */}
                <div className="pt-2 mt-2 border-t border-dashed border-[var(--color-border)]">
                  <div className="flex items-center text-sm font-medium text-[var(--color-text-neutral)] mb-1">
                    <span className="text-[var(--color-primary)] mr-2">Contact:</span>
                    {item.contactName}
                  </div>
                  <div className="flex items-center text-sm text-[var(--color-text-subtle)]">
                    <span className="text-[var(--color-primary)] mr-2">Phone:</span>
                    {item.contactPhone}
                  </div>
                </div>

              </div>
            </div>
          ))}
      </div>
    </div>
  )
}

export default LostItems
