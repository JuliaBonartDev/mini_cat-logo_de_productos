import "./ProductButton.css"

const ProductButton = ({ color = "lightblue", onClick, children }) => {
    return (
        <button style={{ backgroundColor: color }} onClick={onClick}>{children}</button>
    )
};

export default ProductButton;