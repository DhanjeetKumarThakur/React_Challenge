import { useState } from "react";

const App = () => {

  const [hide, setHide] = useState(false)
  const [counter, setCounter] = useState(0);

  const incrementCount = () => {
    setCounter(prevCount => prevCount + 1);
  }

  const decrementCount = () => {
    setCounter(prevCount => prevCount - 1);
  }

  const resetCounter = () => {
    setCounter(0);
  }

  const hideButton = () => {
    setHide(prevHide => !prevHide);
  }
  return (
    <>
      <section>
        <h3>{counter} </h3>
        <button onClick={incrementCount} >Increase Count</button>
        <button onClick={decrementCount} > Decrease Count</button>
        <button onClick={resetCounter} > Reset Counter</button>

        <hr />
        <h3>Employee Details</h3>
        <button onClick={hideButton} > {hide ? 'Hide' : 'Show'} Employee Details</button>
        {
          hide && (
            <div>
              <h4>Raju</h4>
              <h5>Developer</h5>
            </div>

          )
        }
      </section>
    </>
  )
}

export default App;