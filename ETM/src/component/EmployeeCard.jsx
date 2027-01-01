import { Card, CardContent, Switch, Typography, Chip, Avatar, FormControlLabel, FormGroup } from "@mui/material";
//import { useState } from "react";

const EmployeeCard = ({ employee }) => {

    const { name, email, role, department, active } = employee;

    // const [status, setStatus] = useState(false);

    // const handleChange = () => {
    //     setStatus(prevStatus => !prevStatus);
    // }

    return (
        <Card sx={{ maxWidth: '400px', maxHeight: '200px', padding: '20px', marginRight: '40px' }}>
            <CardContent>
                <Typography variant="h6">
                    <Avatar sx={{ bgcolor: 'green' }}>{name.charAt(0)}</Avatar>{name}
                </Typography>

                <Typography variant="h5">{email}</Typography>
                <Typography variant="body2">
                    {role}
                </Typography>

                <Typography variant="body2">
                    Department: {department}
                </Typography>

                <Chip
                    label={active ? 'Active' : 'Not-Active'}
                    color={active ? "success" : "default"}
                />

                {/* 
                <FormGroup>
                    <FormControlLabel control={<Switch onChange={handleChange} />} label={status ? 'Deactivate' : 'Activate'} />
                </FormGroup> */}
            </CardContent>
        </Card>
    );
};

export default EmployeeCard;
