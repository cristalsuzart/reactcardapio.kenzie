import { MdDelete } from "react-icons/md";
import "./index.scss";

export const CartItemCard = ({ product, onRemoveFromCart }) => {
   return (
      <li className="cart-item-card">
         <div className="cart-item-card__info">
            <img className="cart-item-card__image" src={product.img} alt={product.name} />
            <div>
               <h3 className="cart-item-card__name">{product.name}</h3>
               <span className="cart-item-card__price">
                  {product.price.toLocaleString('pt-BR', { style: "currency", currency: "BRL"})}
               </span>
            </div>
         </div>
         <button
            className="cart-item-card__delete"
            aria-label="delete"
            title="Remover item"
            onClick={() => onRemoveFromCart(product.id)}
         >
            <MdDelete size={21} />
         </button>
      </li>
   );
};
