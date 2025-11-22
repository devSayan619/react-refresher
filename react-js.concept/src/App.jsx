import ContextButtonComponent from "./components/context_concept/ContextButtonComponent";
import ContextTextComponent from "./components/context_concept/ContextTextComponent";
import ProductList from "./components/products";
import UseReducerExample from "./components/use-reducer-example.jsx";
import User from "./components/user/User";

// const dummyProductData = ["Product 1", "Product 2", "Product 3"];
function App() {
  return (
    <div className="main">
      <h1>react js</h1>
      {/* <ProductList name="Sayan" city="Delhi" products={dummyProductData} /> */}
      {/* <User /> */}

      {/* <ContextButtonComponent />
      <ContextTextComponent /> */}
      <UseReducerExample />
    </div>
  );
}

export default App;
