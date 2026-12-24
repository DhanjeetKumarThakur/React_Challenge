import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useState } from "react";

const DarkMode = ({ children }) => {
    const [mode, setMode] = useState(true);
    const theme = createTheme({
        palette: {
            mode: mode ? 'dark' : 'light'
        }
    });

    return (
        <>
            <ThemeProvider theme={theme} >
                <CssBaseline />
                <Button onClick={() => setMode(prevMode => !prevMode)} />
                {children}
            </ThemeProvider>
        </>
    )
}

export default DarkMode;