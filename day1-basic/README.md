# Day 1 - Learnings 
__Learning point__: Not everything needs state. Use state when data changes over time and that change should be reflected in the UI.

## Today Assignment 

Create a simple Personal Profile Card using React.

Requirements

Your application should display:
1. Your name.
2. Your professional title.
3. A short introduction.
4. Your technical skills.
5. Your learning goal.

### My Approach 
```js
//MyApproach.jsx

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
```

## Code Review 
#### 1. __What's Good__
    - Functional component: Used an arrow function to create components.
    - Object-based data: Grouping user information into an object is a good approach.
    - Array for technical skills: Good choice because skills are a collection of values.
    - MUI: For exploring a component library.
    - JSX expressions: Correctly accessing object properties using `{userDetails.name}`
#### 2. __Issues__
- __Unnecessary use of `useState` and `useEffect`__

    ```js
        const [userDetails, setUserDetails] = useState({});

        useEffect(() => {
            const user = {
                name: 'Dhanjeet Thakur',
                profession: 'Software Engineer'
            }

            setUserDetails(user);
        }, []);
        ```

Ask yourself:

Does this data come from an API? Does it change dynamically? Are we fetching it from a backend?

No. It's static data.

So why are we using state and an effect?

We can simply declare the object inside the component.

__Learning point__: Not everything needs state. Use state when data changes over time and that change should be reflected in the UI.

--- 

### Better Approach 
```js
//BetterApproach.jsx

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
```
