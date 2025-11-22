function ButtonComponent() {
  return <button>click</button>;
}

function ProductItem({ pr, val }) {
  return (
    <div key={val} className="whole">
      <p>{pr}</p>
      <ButtonComponent key={val} />
    </div>
  );
}

export default ProductItem;
