import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
export const AddToCart = () => {
  // const selector = useSelector((state) => state.cart.value);
  // console.log("selector", selector);

  const cartSelector = useSelector((state) => state.cart.items);
  console.log("selector", cartSelector);
  return (
    <>
      <Link to="/cart">
        <div className="cart">
          <div className="cart-icon">
            <img
              src="https://img.icons8.com/material-outlined/24/ffffff/shopping-cart.png"
              className="cart-icon"
              alt="Inage"
            />{" "}
            <span className="cart-count">
              {cartSelector.length ? cartSelector.length : 0}
            </span>
          </div>
        </div>
      </Link>
    </>
  );
};
