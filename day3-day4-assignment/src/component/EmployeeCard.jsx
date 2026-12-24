import { Card, CardContent, Switch, Typography, Chip, Avatar, FormControlLabel, FormGroup } from "@mui/material";
//import FormGroup from '@mui/material/FormGroup';
import { useState } from "react";

const EmployeeCard = ({ name, role, department }) => {

    const [status, setStatus] = useState(false);

    const handleChange = () => {
        setStatus(prevStatus => !prevStatus);
    }

    return (
        <Card sx={{ maxWidth: '400px', maxHeight: '200px', padding: '20px', marginRight: '40px' }}>
            <CardContent>
                <Typography variant="h6">
                    <Avatar sx={{ bgcolor: 'green' }}>{name.charAt(0)}</Avatar>{name}
                </Typography>

                <Typography variant="body2">
                    {role}
                </Typography>

                <Typography variant="body2">
                    Department: {department}
                </Typography>

                <Chip
                    label={status ? 'Active' : 'Not-Active'}
                    color={status ? "success" : "default"}
                />

                {/* <button onClick={() => setStatus(!status)} style={{ marginLeft: '10px' }}>
                    {status ? 'Deactivate' : 'Activate'}
                </button> */}

                <FormGroup>
                    <FormControlLabel control={<Switch onChange={handleChange} />} label={status ? 'Deactivate' : 'Activate'} />
                </FormGroup>
            </CardContent>
        </Card>
    );
};

export default EmployeeCard;