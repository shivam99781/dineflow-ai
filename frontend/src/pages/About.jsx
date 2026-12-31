import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100 p-12 text-center">
        <h1 className="text-4xl font-bold mb-4">About DineFlow AI</h1>
        <p className="text-gray-600">
          DineFlow AI makes restaurant ordering and table booking simple and convenient.
        </p>
      </main>

      <Footer />
    </>
  )
}

export default About