import { useState, type use } from "react"

export default function Cart() {
    const [count, setCount] = useState(0);

    const handleClickToCart = () => {
        setCount(count + 1);
    };

  return (
    <>
        <h2>Shopping Cart</h2>
        <p>Items in Cart: {count}</p>
        <button onClick={handleClickToCart}>Add to Cart</button>
    </>
  )
}