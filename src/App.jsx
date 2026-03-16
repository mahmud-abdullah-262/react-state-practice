
import { useState } from 'react'
import './App.css'


function App() {
 const [show, setShow] = useState(false)
 const handleVisibility = () => {
  setShow(!show)
 }
  return (
    <>
      <div id='center'>
        {show && <p>Hallo React Learner!</p>}
       
        <button onClick={handleVisibility} className='buttonIcon'>{show ? 'hide' : 'show'}</button>
      </div>
    </>
  )
}

export default App
