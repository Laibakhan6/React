import React from 'react'
import { useState } from 'react'

const App = () => {

  const [count,setCount] = useState(0);
  return (
    <>
    <h1>{count}</h1>
    <button type='button' onClick={()=> setCount(count+1)} className='btn'>Add</button>
    <button type='button' onClick={()=> setCount(count-1)} className='btn'>sub</button>
    </>
  );
}
export default App;
