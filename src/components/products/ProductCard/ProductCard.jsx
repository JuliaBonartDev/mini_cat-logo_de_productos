import "./ProductCard"
import "./ProductCard.css"
import ProductButton from "../ProductButton/ProductButton"

const ProductCard = ({img, name, price, colorBtn}) => {
    const handleClick = () => console.log(`Añadiste ${name} al carrito`);

    return (
        <div className="cards-container">
            <img src={img} alt={name} className="card-image"
      />
      <h2>{name}</h2>
      <p>{price} €</p>

      {price > 10 && <p className="premium">Producto premium</p>}
      <ProductButton color={colorBtn} onClick={handleClick}>Añadir al carrito</ProductButton>
        </div>
    )
};

export default ProductCard;