import Nav from "./Components/Nav";
import Banner from "./Components/Banner";
import Players from "./Components/Players";
import { Suspense } from 'react';
import type { Iplayers } from "./Types/playerTypes";



const playersFetch = async():Promise<Iplayers[]> => {
  const res = await fetch('/data.json');
  const data = await res.json();
  return data;
}


function App() {
  const playersPromise = playersFetch();

  return (
    <>
    <Nav></Nav>
    <Banner></Banner>
      <h2>Choosing Project Members</h2>
      <Suspense fallback='Loading................'>
          <Players palyersPromise = {playersPromise}></Players>
      </Suspense>
    </>
  )
}




export default App;
