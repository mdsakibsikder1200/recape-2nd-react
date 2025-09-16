import Counter from './Counter';
import './App.css'

function App() {

  function handleClick(){
    alert(" i am clicked.")
  }

  const run = () => {
    alert("it's run.")
  }
   
   
  return (

    <>
       
      <h1>Vite + React</h1>

       <Counter></Counter>

       <button onClick={handleClick}>Click me</button>
       <button onClick={run}>clicked 3</button>
       <p>vite run </p>
    </>
  )
}

export default App
