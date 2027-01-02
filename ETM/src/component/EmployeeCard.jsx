import { Card, CardContent, Typography, Chip, Avatar } from "@mui/material";


const EmployeeCard = ({ employee }) => {

    const { name, email, role, department, active } = employee;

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

            </CardContent>
        </Card>
    );
};

export default EmployeeCard;