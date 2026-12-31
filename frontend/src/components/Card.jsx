function Card({ title, description, price }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="bg-gray-200 h-36 rounded-lg mb-4"></div>

      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {title}
      </h2>

      <p className="text-gray-600 mb-3">
        {description}
      </p>

      <p className="font-semibold text-gray-800">
        {price}
      </p>
    </div>
  )
}

export default Card