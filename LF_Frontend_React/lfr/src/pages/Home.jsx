import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-red-50 to-white py-20 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-[var(--color-primary)] mb-6 tracking-tight">
          Lost Something?
        </h1>
        <p className="text-xl text-[var(--color-text-subtle)] max-w-2xl mx-auto mb-12 leading-relaxed">
          Don't panic. Our community-driven portal helps you reconnect with your belongings. Report lost items or help
          others find theirs.
        </p>
      </div>

      {/* CTA Cards Section */}
      <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-20">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Lost Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-red-100 card-hover flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-[var(--color-primary)] transition-colors duration-300">
              <svg
                className="w-10 h-10 text-[var(--color-primary)] group-hover:text-white transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-[var(--color-primary)] mb-4">I Lost Something</h2>
            <p className="text-[var(--color-text-subtle)] mb-8 flex-grow">
              Submit a report for your lost item so others can help you find it. Browse the found items list to see if
              it has already been turned in.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Link to="/report-lost" className="btn-primary text-center">
                Report Lost Item
              </Link>
              <Link
                to="/found-items"
                className="px-6 py-3 rounded-lg border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold hover:bg-red-50 transition-colors text-center"
              >
                Browse Found Items
              </Link>
            </div>
          </div>

          {/* Found Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-red-100 card-hover flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-[var(--color-primary)] transition-colors duration-300">
              <svg
                className="w-10 h-10 text-[var(--color-primary)] group-hover:text-white transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-[var(--color-primary)] mb-4">I Found Something</h2>
            <p className="text-[var(--color-text-subtle)] mb-8 flex-grow">
              Be a hero! Report an item you found to help return it to its owner. Check the lost items list to see if
              someone is looking for it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Link to="/report-found" className="btn-primary text-center">
                Report Found Item
              </Link>
              <Link
                to="/lost-items"
                className="px-6 py-3 rounded-lg border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold hover:bg-red-50 transition-colors text-center"
              >
                Browse Lost Items
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
