import { useState, useEffect } from "react";
import { Typography } from "@mui/material";
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';


const MyApproach = () => {
    const [userDetails, setUserDetails] = useState({});


    useEffect(() => {
        const user = {
            name: 'Dhanjeet Thakur',
            profession: 'Software Engineer',
            intro: `I am a Software engineer trying to build a engineering mindset.`,
            technical_skills: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'JavaScript'],
            learning_goal: 'Be a better engineer by building the strong foundation skills'
        }

        setUserDetails(user);

        console.log('Object', userDetails);
    }, [])


    return (
        <>
            <Typography variant="h3">
                <SentimentSatisfiedAltIcon />
                {userDetails.name}</Typography>
            <Typography variant="h4">{userDetails.profession}</Typography>
            <Typography variant="h5">{userDetails.intro}</Typography>
            <Typography variant="h5">{userDetails.intro}</Typography>


        </>
    )
};

export default MyApproach;
