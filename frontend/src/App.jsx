import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

import About from './pages/About'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="px-8 py-12 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-8">
          Popular Menu
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card title="Classic Burger" description="Fresh and delicious burger." price="₹149" />
          <Card title="Chicken Pizza" description="Pizza with delicious toppings." price="₹249" />
          <Card title="Cold Coffee" description="Refreshing chilled coffee." price="₹99" />
        </div>
      </section>

      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App