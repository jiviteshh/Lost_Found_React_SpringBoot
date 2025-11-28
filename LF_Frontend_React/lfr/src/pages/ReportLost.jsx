"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { uploadFile, createLostItem } from "../api/client"

const ReportLost = () => {
  const navigate = useNavigate()
  const [preview, setPreview] = useState(null)
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
    image: null,
    contactName: "",
    contactPhone: "",
  })

  const [serverErrors, setServerErrors] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }))
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      let imageUrl = null

      if (formData.image) {
        const fd = new FormData()
        fd.append("file", formData.image)

        const res = await uploadFile(fd)
        // Extract URL from response structure: { success: true, data: { imageUrl: "..." } }
        imageUrl = res?.data?.imageUrl || res?.imageUrl || res?.url || res?.fileName || null
      }

      const payload = {
        title: formData.title,
        date: formData.date,
        location: formData.location,
        description: formData.description,
        contactName: formData.contactName,
        contactPhone: formData.contactPhone,
        imageUrl: imageUrl,
      }

      // debug: log payload sent to backend
      console.log('Submitting lost item payload:', payload)

      await createLostItem(payload)
      setServerErrors(null)
      alert("Report submitted successfully.")
      navigate("/lost-items")
    } catch (err) {
      console.error("Failed to submit lost item:", err)
      // show full structured error in console for debugging
      console.error('Backend error details (raw):', err.data || err)
      try {
        console.error('Backend error JSON:', JSON.stringify(err.data, null, 2))
      } catch (e) {
        // ignore stringify failures
      }

      // set structured server errors for UI rendering
      setServerErrors(err.data || err?.message || String(err))

      // give a concise alert to the user
      const msg = (err?.data?.message) || err?.message || 'Failed to submit. See console.'
      alert(msg)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-[var(--color-border)]">
        <div className="bg-[var(--color-primary)] px-8 py-6">
          <h2 className="text-2xl font-bold text-white">Report a Lost Item</h2>
          <p className="text-red-100 mt-1">Fill in the details below to help us find your item.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[var(--color-text-neutral)] mb-2">Item Title</label>
              <input
                type="text"
                name="title"
                required
                placeholder="e.g., Black Leather Wallet"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[var(--color-text-neutral)] mb-2">Date Lost</label>
              <input type="date" name="date" required value={formData.date} onChange={handleChange} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[var(--color-text-neutral)] mb-2">
              Location Lost (Approximate)
            </label>
            <input
              type="text"
              name="location"
              required
              placeholder="e.g., Main Library, 2nd Floor"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[var(--color-text-neutral)] mb-2">Description</label>
            <textarea
              name="description"
              rows="4"
              required
              placeholder="Provide distinguishing features, contents, brand, etc."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          {/* Contact info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[var(--color-text-neutral)] mb-2">Contact Name</label>
              <input
                type="text"
                name="contactName"
                required
                placeholder="Your full name"
                value={formData.contactName}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[var(--color-text-neutral)] mb-2">Contact Phone</label>
              <input
                type="tel"
                name="contactPhone"
                required
                placeholder="e.g., +1 555 555 5555"
                value={formData.contactPhone}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* IMAGE UPLOAD BOX */}
          <div>
            <label className="block text-sm font-semibold text-[var(--color-text-neutral)] mb-2">Upload Image</label>

            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors bg-[var(--color-bg-card)]">

              <div className="space-y-1 text-center">

                {preview ? (
                  <div className="mb-4">
                    <img
                      src={preview}
                      alt="Preview"
                      className="mx-auto h-48 object-contain rounded"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setPreview(null)
                        setFormData((p) => ({ ...p, image: null }))
                      }}
                      className="text-sm text-[var(--color-error)] font-semibold hover:underline mt-2"
                    >
                      Remove Image
                    </button>
                  </div>
                ) : (
                  <>
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400"
                      stroke="currentColor"
                      fill="none"
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                    >
                      <path
                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <div className="flex text-sm text-gray-600 justify-center">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-[var(--color-primary)] hover:text-[var(--color-hover)]"
                      >
                        <span>Upload a file</span>
                        <input
                          id="file-upload"
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={handleImageChange}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>

                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full btn-primary text-lg">
              Submit Report
            </button>
          </div>

          {/* Server-side validation errors */}
          {serverErrors ? (
            <div className="mt-4 p-4 rounded border border-[var(--color-border)] bg-[var(--color-bg-card)]">
              <p className="font-semibold text-[var(--color-error)]">Submission errors:</p>
              <ul className="mt-2 list-disc pl-5 text-sm text-[var(--color-text-neutral)]">
                {typeof serverErrors === 'string' ? (
                  <li>{serverErrors}</li>
                ) : (
                  // serverErrors may be { message, data: { field: msg } }
                  Object.entries(serverErrors.data || serverErrors).map(([k, v]) => (
                    <li key={k}>
                      <strong className="capitalize">{k}:</strong> {String(v)}
                    </li>
                  ))
                )}
              </ul>
            </div>
          ) : null}

        </form>
      </div>
    </div>
  )
}

export default ReportLost
