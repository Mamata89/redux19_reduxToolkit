import { useDispatch, useSelector } from "react-redux";
import { addToItem, removeFromItem } from "./reduxToolkit/slice";
import { useEffect } from "react";
import { fetchData } from "./reduxToolkit/ProductSlice";

export const Product = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    console.log("inside useeddect");
    dispatch(fetchData());
  }, []);

  const productSelector = useSelector((state) => state.products.items);
  console.log("products details", productSelector);

  const cartSelector = useSelector((state) => state.cart.items);

  console.log("selector", cartSelector);
  return (
    <>
      <div className="grid">
        {productSelector.length &&
          productSelector.map((item) => (
            <div className="card">
              <img src={item.thumbnail} />
              <div className="content">
                <div className="title">{item.title}</div>
                <div className="brand">{item.brand}</div>
                <div className="price">{item.price}</div>
                <div className="rating">{item.rating}</div>
              </div>

              {cartSelector.find((cartId) => cartId.id === item.id) ? (
                // <button className="btn btn-disable">Added In Cart</button>
                <button
                  className="remove-btn"
                  onClick={() => dispatch(removeFromItem(item))}
                >
                  Remove From Cart
                </button>
              ) : (
                <button
                  className="btn"
                  onClick={() => dispatch(addToItem(item))}
                >
                  Add to Cart
                </button>
              )}
            </div>
          ))}
      </div>
      {/* <button className="btn" onClick={() => dispatch(addToItem(1))}>
              Add to Cart
            </button>
            <button
              className="remove-btn"
              onClick={() => dispatch(removeFromItem())}
            >
              Remove From Cart
            </button> */}
    </>
  );
};
