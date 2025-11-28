import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import ReportLost from "./pages/ReportLost"
import ReportFound from "./pages/ReportFound"
import LostItems from "./pages/LostItems"
import FoundItems from "./pages/FoundItems"
import ItemDetails from "./pages/ItemDetails"
import ExperienceReviewsPage from "./pages/ExperienceReviewsPage"

// Admin imports
import AdminLogin from "./admin/AdminLogin"
import AdminDashboard from "./admin/AdminDashboard"
import ManageLostItems from "./admin/ManageLostItems"
import ManageFoundItems from "./admin/ManageFoundItems"
import ManageReviews from "./admin/ManageReviews"

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Routes - No navbar/footer */}
        <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/lost-items" element={<ManageLostItems />} />
        <Route path="/admin/found-items" element={<ManageFoundItems />} />
        <Route path="/admin/reviews" element={<ManageReviews />} />

        {/* Public Routes - With navbar/footer */}
        <Route path="*" element={
          <div className="min-h-screen bg-[var(--color-bg-base)] flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/lost-items" element={<LostItems />} />
                <Route path="/found-items" element={<FoundItems />} />
                <Route path="/report-lost" element={<ReportLost />} />
                <Route path="/report-found" element={<ReportFound />} />
                <Route path="/experience" element={<ExperienceReviewsPage />} />
                <Route path="/item/:id" element={<ItemDetails />} />
              </Routes>
            </main>

            {/* Simple Footer */}
            <footer className="bg-white border-t border-[var(--color-border)] py-8 mt-auto">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-[var(--color-text-footer)] text-sm">
                  &copy; 2025 Campus Lost & Found Portal. All rights reserved.
                </p>
              </div>
            </footer>
          </div>
        } />
      </Routes>
    </Router>
  )
}

export default App

