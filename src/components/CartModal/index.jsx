import { MdClose } from "react-icons/md";
import { CartItemCard } from "./CartItemCard";
import "./index.scss";

export const CartModal = ({ cartList, onClose, onRemoveFromCart, onRemoveAllFromCart }) => {
   const total = cartList.reduce((prevValue, product) => {
      return prevValue + product.price;
   }, 0);

   return (
      <div className="cart-modal-overlay">
         <div className="cart-modal" role="dialog" aria-modal="true">
            <div className="cart-modal__header">
               <h2 className="cart-modal__title">Carrinho de compras</h2>
               <button
                  className="cart-modal__close"
                  aria-label="close"
                  title="Fechar"
                  onClick={onClose}
               >
                  <MdClose size={21} />
               </button>
            </div>
            <div className="cart-modal__body">
               {cartList.length === 0 ? (
                  <p className="cart-modal__empty">Seu carrinho está vazio.</p>
               ) : (
                  <ul>
                     {cartList.map((product) => (
                        <CartItemCard
                           key={product.id}
                           product={product}
                           onRemoveFromCart={onRemoveFromCart}
                        />
                     ))}
                  </ul>
               )}
            </div>
            <div className="cart-modal__footer">
               <div className="cart-modal__total">
                  <span>Total</span>
                  <span>{total.toLocaleString('pt-BR', { style: "currency", currency: "BRL"})}</span>
               </div>
               <button
                  className="cart-modal__clear"
                  type="button"
                  disabled={cartList.length === 0}
                  onClick={onRemoveAllFromCart}
               >
                  Remover todos
               </button>
            </div>
         </div>
      </div>
   );
};
