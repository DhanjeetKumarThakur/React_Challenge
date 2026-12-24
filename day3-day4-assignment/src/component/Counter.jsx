import { Box, Typography, Button } from "@mui/material";
import { useState } from "react";

const Counter = () => {

    const [count, setCount] = useState(0);

    const incrementCount = () => {
        setCount(preCount => preCount + 1);
    }


    const decrementCount = () => {
        setCount(preCount => preCount - 1);
    }


    const resetCount = () => {
        setCount(0);
    }

    return (
        <Box>
            <Typography variant='h3'>Task Counter: {count}</Typography>

            <Button variant="Contained" onClick={incrementCount}>Increment Counter</Button>
            <Button variant="Outline" onClick={decrementCount} > Decrement Counter</Button>
            <Button variant="Text" onClick={resetCount} > Reset Counter</Button>

        </Box>
    )
}

export default Counter;