import { useEffect, useState } from "react"
import ProductCard from "./components/ProductCard"
import "./App.css"

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <>
      <h1>Product List</h1>

      {products.map((item) => (
        <ProductCard 
          key={item._id}
          name={item.name} 
          price={item.price} 
        />
      ))}
    </>
  )
}

export default App