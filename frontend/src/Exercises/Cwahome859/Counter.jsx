import { useState } from "react";

function counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>Counter</h2>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count +1)}>Icrement</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}

export default counter;
