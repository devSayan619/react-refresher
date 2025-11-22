import { useEffect, useState } from "react";
import ProductItem from "./components/product-items";

const initialState = false;

function ProductList({ name, city, products }) {
  const [flag, setFlag] = useState(initialState);
  const [count, setCount] = useState(0);
  const [changeColor, setChangeColor] = useState(false);

  function handleToggle() {
    setFlag(!flag);
  }

  useEffect(() => {
    setFlag(!flag);
    console.log("run only once");
  }, [flag]);

  useEffect(() => {
    console.log("Count changes");
  }, [count]);

  function handleCountIncrease() {
    setCount(count + 1);
  }

  useEffect(() => {
    if (count >= 10 && count <= 20) {
      setChangeColor(true);
    } else {
      setChangeColor(false);
    }
  }, [count]);

  return (
    <div>
      <h3 className="title">ECommerce Project</h3>

      <div>
        <button
          onClick={handleCountIncrease}
          style={{ backgroundColor: changeColor ? "green" : "" }}
        >
          Increase count
        </button>
        <p>Count is {count}</p>
      </div>
      <button onClick={handleToggle}>Toggle Button</button>
      <h4>{flag ? `name ${name} city is ${city}` : `hello`}</h4>
      <ul>
        {products.map((el, i) => (
          <ProductItem pr={el} val={i} />
        ))}
      </ul>
    </div>
  );
}
export default ProductList;
