function Footer() {
  return (
    <footer className="bg-gray-200 text-center py-8 mt-12">
      <h2 className="font-bold text-gray-800 text-lg mb-3">
        DineFlow AI
      </h2>

      <div className="flex justify-center gap-6 text-gray-600 mb-4">
        <a href="/">Home</a>
        <a href="/menu">Menu</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>

      <p className="text-sm text-gray-500">
        © 2026 DineFlow AI. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer