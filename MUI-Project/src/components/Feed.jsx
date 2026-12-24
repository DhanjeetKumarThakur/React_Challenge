import Box from "@mui/material/Box"
import FeedCard from "./FeedCard";

const Feed = () => {

    return (
        <>
            <Box sx={{ flex: '4', flexDirection: 'column', gap: '2rem' }} >
                <FeedCard />
                <FeedCard />
                <FeedCard />
                <FeedCard />
                <FeedCard />
            </Box>
        </>
    );
};

export default Feed;