import { Suspense, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Cart from './Cart'
import User from './User'

/**fallback
 * 1. Suspense fallback
 * 2. Create a promise function to fetch data
 * 3. Send the promise function to the component as a prop
 * 4. Use the promise function in the component to fetch data
 * 5. Use the data in the component
 * 6. Use the fallback prop to show a loading state while the data is being fetched
 * 7. Use the Suspense component to wrap the component that is fetching data
 * 8. Use the Suspense component to wrap the component that is fetching data and show a loading state while the data is being fetched
 */
const userDataPromise = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await response.json();
  return data;
}

function App() {
    // const handleClick = () => {
    //   alert("You are Registred Successfully");
    // }

//     const handleClickToCart = (id: number) => {
//       alert(`You are added to cart Successfully 
// Your ID: ${id}`);
//     }

  const userProps: any = {
    userDataPromise: userDataPromise(),
  }

  return (
    <>
      <Cart></Cart>
      <Suspense fallback={<div>Loading...</div>}>
        <User userDataPromise={userDataPromise()} />
      </Suspense>

      {/* <button onClick={handleClick}>Click Me</button> */}
      {/* <button onClick={() => handleClickToCart(23)}>Add to Cart</button> */}

      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
      </section>
    </>
  )
}

export default App
