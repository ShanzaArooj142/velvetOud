
import React, { useState, useEffect } from 'react'

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const getProducts = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/products')
      const data = await response.json()

      setProducts(data.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getProducts()
  }, [])

  if (loading) {
    return <h1 className="text-white">Loading...</h1>
  }

  return (
    <div className="bg-[#0B0B0D] min-h-screen text-white p-6">
      <h1 className="text-4xl font-bold mb-8">VORA Watches</h1>

      <div className="flex flex-wrap gap-6">
        {products.map((product) => (
          <div key={product._id} className="w-64 bg-neutral-900 p-4 rounded-xl">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg"
            />

            <h2 className="text-xl font-semibold mt-3">{product.name}</h2>
            <p className="text-gray-400 mt-2">{product.description}</p>
            <p className="text-yellow-500 font-bold mt-3">Rs. {product.price}</p>
            <p className="text-gray-400">Stock: {product.stock}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
