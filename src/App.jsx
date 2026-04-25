import { Suspense } from 'react';
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Players from './components/Players/Players';

const featchPlayer = async()=>{
  const res = await fetch("/data.json")
  return res.json();
}

function App() {
  const playersPromise = featchPlayer();

  return (
    <>
  <Navbar />
  <Suspense fallback={"Looading..."}>
  <Players playersPromise={playersPromise}/>
  </Suspense>
    </>
  )
}

export default App
