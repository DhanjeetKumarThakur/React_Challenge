Day 2 - Props 

```
src/
│
├── components/
│   ├── EmployeeCard.jsx
│   └── Navbar.jsx
│
├── App.jsx
└── main.jsx
```

```js
import { Card, CardContent, Typography, Chip } from "@mui/material";

const EmployeeCard = ({ name, role, department, status }) => {

    return (
        <Card>
            <CardContent>
                <Typography variant="h6">
                    {name}
                </Typography>

                <Typography variant="body2">
                    {role}
                </Typography>

                <Typography variant="body2">
                    Department: {department}
                </Typography>

                <Chip
                    label={status}
                    color={status === "Active" ? "success" : "default"}
                />
            </CardContent>
        </Card>
    );
};

export default EmployeeCard;
```
App.jsx
```js
import { Box, Typography } from "@mui/material";
import EmployeeCard from "./components/EmployeeCard";

const App = () => {

    return (
        <Box sx={{ padding: 3 }}>

            <Typography variant="h4" sx={{ mb: 3 }}>
                Employee Directory
            </Typography>

            <EmployeeCard
                name="Rahul Sharma"
                role="Java Developer"
                department="IT"
                status="Active"
            />

            <EmployeeCard
                name="Priya Sharma"
                role="QA Engineer"
                department="Testing"
                status="Active"
            />

        </Box>
    );
};

export default App;
```

Notice that we separated the EmployeeCard component into its own file.

This is a common project organization approach.

## Assignment 
__Challenge:__ Build a Personal Profile Dashboard using component composition.

Your application should have following structure
```
App
│
├── Navbar
│
├── ProfileCard
│   ├── User information
│   └── Technical skills
│
├── LearningGoal
│
└── Footer
```
Requirements
1. Create a separate `Navbar` component.
2. Create a reusable `ProfileCard` component.
3. Pass user information using Props.
4. Pass technical skills as an array.
5. Use `.map()` to display skills.
6. Create a `LearningGoal` component.
7. Use children inside at least one reusable component.
8. Use Material UI for the UI.


### Code Review
**1. ProfileCard.jsx**

Your implementation:
```js
const ProfileCard = ({name, profession, skills:technical_skill, learning_goal}) => {
```
Good use of destructuring and aliasing!

Let's understand this:
```js
skills: technical_skill
```
That's perfectly valid.

One suggestion: use camelCase for JavaScript variable names.

I'd prefer `technicalSkills` over `technical_skill`.

Also, your JSX has an unnecessary fragment:
```js
return (
    <>
        <Card>
            ...
        </Card>
    </>
);
```
Since you're returning only one root element, you can directly return the Card.

Suggested improvement:
```js
const ProfileCard = ({
    name,
    profession,
    skills: technicalSkills,
    learning_goal
}) => {

    return (
        <Card sx={{
            bgcolor: 'black',
            color: 'white',
            maxWidth: 345,
            boxShadow: 10
        }}>
            <CardHeader
                avatar={<PersonPinIcon />}
                title="User Profile"
            />

            <CardContent>
                <Typography variant="h3">
                    {name}
                </Typography>

                <Typography variant="h4">
                    {profession}
                </Typography>

                {technicalSkills.map((skill) => (
                    <Chip key={skill} label={skill} />
                ))}

                <LearningGoal learning_goal={learning_goal} />
            </CardContent>
        </Card>
    );
};
```
**2. LearningGoal.jsx**

Your current implementation:
```js
const LearningGoal = ({ learning_goal }) => {
    return (
        <>
            <Typography variant="h5">
                {learning_goal}
            </Typography>
        </>
    )
};
```
There are two possible approaches:

Approach A – Domain-specific component

`LearningGoal` is responsible specifically for displaying a learning goal.

Approach B – Generic component

Create something like `InfoSection` that can display different types of information.

```js
<InfoSection title="Learning Goal">
    Today 1% better than yesterday.
</InfoSection>

<InfoSection title="Professional Summary">
    Java Backend Developer.
</InfoSection>
```
