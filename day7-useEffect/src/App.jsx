import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  console.log("Rendering");

  useEffect(() => {
    console.log("Effect executed");
  }, [count]);

  return (
    <button onClick={() => setCount(prev => prev + 1)}>
      Count: {count}
    </button>
  );
}


function ResizeTracker() {

  useEffect(() => {
    console.log("Effect: Component mounted");

    const handleResize = () => {
      console.log("Window resized");
    };

    window.addEventListener("resize", handleResize);

    return () => {
      console.log("Cleanup: Component unmounted");

      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <h2>Resize Tracker Active</h2>;
}



const App = () => {
  const [showTracker, setShowTracker] = useState(true);
  return (
    <div>
      <h1>useEffect</h1>
      {/* <Counter /> */}

      <div>
        <button onClick={() => setShowTracker(prev => !prev)}>
          Toggle Tracker
        </button>

        {showTracker && <ResizeTracker />}
      </div>
    </div>
  );
};

export default App;