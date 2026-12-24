import Stack from "@mui/material/Stack";
import ApnaSideBar from "./components/ApnaSideBar";
import Navbar from "./components/Navbar";
import Feed from "./components/Feed";
import Rightbar from "./components/Rightbar";
import DarkMode from "./components/DarkMode";
// import SideBar from "./components/SideBar";


const App = () => {

    return (
        <>

            <Navbar />
            <Stack direction={'row'} sx={{ justifyContent: 'space-between' }} spacing={1} >
                <ApnaSideBar />
                <Feed />
                <Rightbar />
            </Stack>

        </>
    )
}

export default App;