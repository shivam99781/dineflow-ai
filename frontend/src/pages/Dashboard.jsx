import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Dashboard() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100 p-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
        <p className="text-gray-600">
          Manage restaurant orders, bookings and daily activity.
        </p>
      </main>

      <Footer />
    </>
  )
}

export default Dashboard