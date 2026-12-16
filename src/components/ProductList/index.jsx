import { ProductCard } from "./ProductCard";
import "./index.scss";

export const ProductList = ({ productList, cartList, onAddToCart }) => {
   return (
      <ul className="product-list">
         {productList.map((product) => (
            <ProductCard
               key={product.id}
               product={product}
               isInCart={cartList.some((item) => item.id === product.id)}
               onAddToCart={onAddToCart}
            />
         ))}
      </ul>
   );
};
