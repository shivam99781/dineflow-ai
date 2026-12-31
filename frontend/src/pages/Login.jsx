import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Login() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100 p-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Login / Signup</h1>
        <p className="text-gray-600">
          Login to your DineFlow AI account.
        </p>
      </main>

      <Footer />
    </>
  )
}

export default Login