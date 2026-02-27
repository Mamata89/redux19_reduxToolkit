import "./App.css";
import { Header } from "./Header";
import { Product } from "./Product";
import { useDispatch } from "react-redux";
import { clearAllItem } from "./reduxToolkit/slice";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartList } from "./CartList";

function App() {
  const dispatch = useDispatch();

  return (
    <>
      {/* <Header />
      <center>
       <button
          style={{ background: "#0b1e92" }}
          className="remove-btn"
          onClick={() => dispatch(clearAllItem())}
        >
          Clear Cart
        </button>
      </center>
      <Product /> */}

      {/* For adding Routing  */}
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/cart" element={<CartList />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
