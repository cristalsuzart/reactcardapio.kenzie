import Logo from "../../assets/Logo.svg";
import { MdSearch, MdShoppingCart } from "react-icons/md";
import "./index.scss";

export const Header = ({ cartCount, onToggleCart, searchTerm, onSearchChange }) => {
   return (
      <header className="header">
         <img className="header__logo" src={Logo} alt="Logo Kenzie Burguer" />
         <div className="header__actions">
            <button
               className="header__cart-button"
               type="button"
               onClick={onToggleCart}
               aria-label="Abrir carrinho de compras"
            >
               <MdShoppingCart size={21} />
               <span className="header__cart-count">{cartCount}</span>
            </button>
            <form
               className="header__search"
               onSubmit={(event) => event.preventDefault()}
            >
               <input
                  className="header__search-input"
                  type="text"
                  placeholder="Buscar produto"
                  value={searchTerm}
                  onChange={(event) => onSearchChange(event.target.value)}
               />
               <button className="header__search-button" type="submit">
                  <MdSearch size={21} />
               </button>
            </form>
         </div>
      </header>
   );
};
