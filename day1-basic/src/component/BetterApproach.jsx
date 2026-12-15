import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import WorkHistoryIcon from '@mui/icons-material/WorkHistory';
import Chip from '@mui/material/Chip';

const BetterApproach = () => {
    const userDetails = {
        name: "Dhanjeet Thakur",
        profession: "Software Engineer",
        intro: "I am a Software Engineer trying to build an engineering mindset.",
        technical_skills: [
            "Java",
            "Spring Boot",
            "Spring Security",
            "JWT",
            "JavaScript"
        ],
        learning_goal: "Be a better engineer by building strong foundational skills."
    };

    return (
        <>
            <Box component="section" sx={{ p: 3 }} >
                <Typography variant="h3">
                    <SentimentSatisfiedAltIcon /> {userDetails.name}
                </Typography>

                <Typography variant="h5">
                    <WorkHistoryIcon />{userDetails.profession}
                </Typography>

                <Typography variant="body">
                    {userDetails.intro}
                </Typography>
                <Typography variant="h6">
                    Technical Skills
                </Typography>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                    {userDetails.technical_skills.map((skill) => (
                        <Chip key={skill} label={skill} />
                    ))}
                </Box>
            </Box>
        </>
    )
};

export default BetterApproach