import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { removeFromItem, clearAllItem } from "./reduxToolkit/slice";
import { useNavigate } from "react-router-dom";
export const CartList = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  const [cartItems, setCartItems] = useState(cartSelector); // create cartItem as another array from cartSelector
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setCartItems(cartSelector); // cartSelector is updated after remove so, update cartItems with removed data
  }, [cartSelector]);

  // Adding Qunatity field to cartItems
  const manageQuantity = (id, q) => {
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
    const cartTempItems = cartItems.map((item) => {
      return item.id === id ? { ...item, quantity } : item;
    });
    console.log("cartTempItems", cartTempItems);
    setCartItems(cartTempItems); //  adding quantity to cartItem
  };

  const handlePlaceHolder = () => {
    localStorage.clear();
    alert("Order Placed");
    dispatch(clearAllItem());
    navigate("/");
  };

  return (
    <>
      <div className="cart-container">
        <div className="cart-header">
          <h2>Your Cart Items</h2>
          <span>{cartItems.length} items</span>
        </div>
        {cartItems.length > 0
          ? cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <img src={item.thumbnail} />
                  <div className="item-details">
                    <h2 style={{ fontSize: "15px", marginBottom: "12px" }}>
                      {item.title}
                    </h2>
                    <h6>{item.brand}</h6>
                  </div>
                </div>
                <div className="item-actions">
                  <div style={{ display: "flex" }}>
                    <input
                      onChange={(e) => manageQuantity(item.id, e.target.value)}
                      value={item.quantity ? item.quantity : 1}
                      style={{ margin: "15px" }}
                      type="number"
                      placeholder="enter quantity"
                    />
                    <div style={{ display: "grid", marginLeft: "10px" }}>
                      <span style={{ color: "#628262" }}>
                        {(item.quantity
                          ? item.price * item.quantity
                          : item.price
                        ).toFixed(2)}
                      </span>
                      <button
                        className="btn"
                        onClick={() => dispatch(removeFromItem(item))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          : null}
        <div className="cart-footer">
          Total:{" "}
          {cartItems
            .reduce(
              (sum, item) =>
                item.quantity
                  ? sum + item.price * item.quantity // if quanityt is there calculate wit price price* qty
                  : sum + item.price, // or else just with price
              0,
            )
            .toFixed(2)}
        </div>
        <button className="btn" onClick={handlePlaceHolder}>
          Place Order
        </button>
      </div>
    </>
  );
};
