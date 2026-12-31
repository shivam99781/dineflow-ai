
function Navbar() {
  return (
    <nav className="bg-gray-200 px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <h1 className="text-xl font-bold text-gray-800">
        DineFlow AI
      </h1>

      <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-gray-700 text-sm">
        <a href="/">Home</a>
        <a href="/menu">Menu</a>
        <a href="/bookings">Bookings</a>
        <a href="/contact">Contact</a>
        <a href="/profile">Profile</a>
      </div>
    </nav>
  )
}

export default Navbar
