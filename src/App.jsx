import './App.css'
import ProductCard from "./components/products/ProductCard/ProductCard"

import img1 from "./assets/images/pexels-enginakyurt-2894285.jpg"
import img2 from "./assets/images/pexels-polina-tankilevitch-4110256.jpg"
import img3 from "./assets/images/pexels-shotbyrain-6944172.jpg"
import img4 from "./assets/images/pexels-pixabay-63637.jpg"


function App() {
  const products = [
    {id: 1, img: img1, name: "melón", price: 1.5, colorBtn: "#DED86A"},
    {id: 2, img: img2, name: "arroz", price: 1, colorBtn: "#e1e1d6ff"},
    {id: 3, img: img3, name: "fresa", price: 3.5, colorBtn: "#F26B55"},
    {id: 4, img: img4, name: "juguete", price: 11, colorBtn: "#82CC7A"}
  ];

  return (
    <section>
      <h1>Catálogo de Productos</h1>
      <h2>Total: {products.length}</h2>
      <div className="products-grid">
      {products.map(({id, img, name, price, colorBtn}) => (
        <ProductCard id = {id} img = {img} name = {name} price = {price} colorBtn = {colorBtn} />
      ))};
      </div>
    </section>
  )
}

export default App
