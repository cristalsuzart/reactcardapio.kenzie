import { useEffect, useState } from "react";
import { CartModal } from "../../components/CartModal";
import { Header } from "../../components/Header";
import { ProductList } from "../../components/ProductList";
import "./index.scss";

// API original (hamburgueria-kenzie-json-serve.herokuapp.com) está fora do ar (app removido do Heroku).
// Substituída por um arquivo estático no próprio projeto, com a mesma estrutura de dados. Detalhes no README.
const PRODUCTS_API_URL = "/products.json";
const CART_STORAGE_KEY = "@hamburgueriaKenzie:cart";

export const HomePage = () => {
   const [productList, setProductList] = useState([]);
   const [cartList, setCartList] = useState(() => {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      return storedCart ? JSON.parse(storedCart) : [];
   });
   const [isCartOpen, setIsCartOpen] = useState(false);
   const [searchTerm, setSearchTerm] = useState("");

   useEffect(() => {
      fetch(PRODUCTS_API_URL)
         .then((response) => response.json())
         .then((data) => setProductList(data))
         .catch((error) => console.error("Erro ao buscar produtos:", error));
   }, []);

   useEffect(() => {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartList));
   }, [cartList]);

   const handleAddToCart = (product) => {
      setCartList((prevCart) =>
         prevCart.some((item) => item.id === product.id)
            ? prevCart
            : [...prevCart, product]
      );
   };

   const handleRemoveFromCart = (productId) => {
      setCartList((prevCart) =>
         prevCart.filter((item) => item.id !== productId)
      );
   };

   const handleRemoveAllFromCart = () => {
      setCartList([]);
   };

   const filteredProductList = productList.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
   );

   return (
      <>
         <Header
            cartCount={cartList.length}
            onToggleCart={() => setIsCartOpen((prevState) => !prevState)}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
         />
         <main>
            <ProductList
               productList={filteredProductList}
               cartList={cartList}
               onAddToCart={handleAddToCart}
            />
            {isCartOpen ? (
               <CartModal
                  cartList={cartList}
                  onClose={() => setIsCartOpen(false)}
                  onRemoveFromCart={handleRemoveFromCart}
                  onRemoveAllFromCart={handleRemoveAllFromCart}
               />
            ) : null}
         </main>
      </>
   );
};
