import { useState } from 'react';
import './App.css';
import Albums from './components/Albums';
import State from './components/State';
import Users from './components/Users';
function App() {

  const [show, setShow] = useState(true);

  const handleShow = () => {
    setShow(!show)
  }
  return (
    <div>
      <State />
      <hr />
      <button onClick={handleShow}>{show ? 'Hide' : 'Show'}</button>
      {
        show && <Users />
      }
      <hr />
      <Albums />
    </div>
  )
}

export default App;
