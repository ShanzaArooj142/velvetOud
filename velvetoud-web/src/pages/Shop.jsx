
import React, { useState, useEffect } from 'react'

const Shop = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const getProducts = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/products')
      const data = await response.json()
      setProducts(data.data || [])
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
    return <h1 className="text-white p-6">Loading...</h1>
  }

  return (
    <div className="bg-[#0B0B0D] min-h-screen text-white p-6">
      <h1 className="text-4xl font-bold mb-3">Our Collection</h1>
      <p className="text-gray-400 mb-8">Explore Our Premium Watches</p>

      <div className="flex flex-wrap gap-6">
        {products.map((product) => (
          <div key={product._id} className="w-64 bg-neutral-900 p-5 rounded-xl border border-[#C6A15B]/30">
            <h2 className="text-xl font-semibold">{product.name}</h2>

            <p className="text-gray-400 mt-3">{product.description}</p>

            <p className="text-[#C6A15B] font-bold mt-4">
              Rs. {product.price}
            </p>

            <p className="text-gray-400 text-sm mt-2">
              Stock: {product.stock}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Shop
