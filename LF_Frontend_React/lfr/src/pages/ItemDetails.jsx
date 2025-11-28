"use client"
import { useEffect, useState } from "react"
import { useParams, useSearchParams, Link } from "react-router-dom"
import { getFoundItem, getLostItem } from "../api/client"

const ItemDetails = () => {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const type = searchParams.get("type") // 'lost' or 'found'

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    const loader = type === "found" ? getFoundItem : getLostItem
    loader(id)
      .then((data) => {
        if (mounted) setItem(data || null)
      })
      .catch((err) => {
        console.error("Error loading item:", err)
        if (mounted) setItem(null)
      })
      .finally(() => mounted && setLoading(false))

    return () => {
      mounted = false
    }
  }, [id, type])

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center">Loading...</div>
    )
  }

  if (!item) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-[var(--color-error)]">Item not found</h2>
        <Link to="/" className="mt-4 text-[var(--color-primary)] underline">
          Go back home
        </Link>
      </div>
    )
  }

  const isLost = type === "lost"
  const badgeClass = isLost ? "badge-lost" : "badge-found"
  const badgeText = isLost ? "LOST" : "FOUND"

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Link
        to={isLost ? "/lost-items" : "/found-items"}
        className="inline-flex items-center text-[var(--color-text-subtle)] hover:text-[var(--color-primary)] mb-6 transition-colors"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to List
      </Link>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[var(--color-border)] grid md:grid-cols-2">
        <div className="h-96 md:h-full bg-gray-100 relative">
          <img src={item.image || "/placeholder.svg"} alt={item.title || item.name} className="w-full h-full object-cover" />
          <img src={item.image || "/placeholder.svg"} alt={item.title || item.name} className="w-full h-full object-cover" />
          <div className={`badge ${badgeClass}`}>
            {badgeText}
          </div>
        </div>

        <div className="p-8 md:p-12 flex flex-col">
          <div className="flex-grow">
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-neutral)] mb-6">{item.title || item.name}</h1>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-[var(--color-text-subtle)] uppercase tracking-wider mb-1">
                  Description
                </h3>
                <p className="text-lg text-[var(--color-text-body)] leading-relaxed">{item.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-subtle)] uppercase tracking-wider mb-1">
                    Location
                  </h3>
                  <p className="font-medium text-[var(--color-text-neutral)] flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-[var(--color-primary)]"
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
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-subtle)] uppercase tracking-wider mb-1">
                    Date
                  </h3>
                  <p className="font-medium text-[var(--color-text-neutral)] flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-[var(--color-primary)]"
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
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[var(--color-border-light)]">
            <button className="w-full btn-primary text-lg shadow-lg">Contact Reporter</button>
            <p className="text-center text-xs text-[var(--color-text-subtle)] mt-4">
              Securely message the person who posted this item.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ItemDetails
