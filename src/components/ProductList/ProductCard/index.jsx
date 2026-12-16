import "./index.scss";

export const ProductCard = ({ product, isInCart, onAddToCart }) => {
    return(
        <li className="product-card">
            <img className="product-card__image" src={product.img} alt={product.name} />
            <div className="product-card__info">
                <h3 className="product-card__name">{product.name}</h3>
                <span className="product-card__category">{product.category}</span>
                <span className="product-card__price">
                    {product.price.toLocaleString('pt-BR', { style: "currency", currency: "BRL"})}
                </span>
                <button
                    className="product-card__button"
                    type="button"
                    disabled={isInCart}
                    onClick={() => onAddToCart(product)}
                >
                    {isInCart ? "Adicionado" : "Adicionar"}
                </button>
            </div>
        </li>
    )
}
