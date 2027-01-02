
import { useState, useId } from "react";

import { Box, TextField, Button, Typography, Paper, Stack, Select, MenuItem, InputLabel, FormControl, FormControlLabel, Checkbox } from "@mui/material";

import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";

const EmployeeForm = ({ handleAddEmployee }) => {

    const initialFormState = {
        name: "",
        email: "",
        role: "",
        department: "",
        active: false
    };

    const [employee, setEmployee] = useState(initialFormState);
    // const [employee, setEmployee] = useState({
    //     id: "",
    //     name: "",
    //     email: "",
    //     role: "",
    //     department: "",
    //     active: false
    // });

    // const handleChange = (event) => {

    //     const { name, value } = event.target;

    //     setEmployee(prevEmployee => ({
    //         ...prevEmployee,
    //         [name]: value
    //     }));
    // };

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setEmployee(prevEmployee => ({
            ...prevEmployee,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    // const handleSubmit = (event) => {

    //     event.preventDefault();

    //     if (!employee.name.trim()) {
    //         alert("Employee name is required");
    //         return;
    //     }

    //     if (!employee.email.trim()) {
    //         alert("Email is required");
    //         return;
    //     }

    //     //employee.id = crypto.randomUUID();

    //     const newEmployee = {
    //         ...employee,
    //         id: crypto.randomUUID()
    //     };

    //     console.log("Employee submitted:", employee);

    //     // Reset form after successful submission
    //     setEmployee({
    //         id: "",
    //         name: "",
    //         email: "",
    //         role: "",
    //         department: "",
    //         active: false
    //     });

    //     // Call the parent function to add the new employee
    //     handleAddEmployee(newEmployee);
    // };

    const handleSubmit = (event) => {
        event.preventDefault();

        const { name, email, role, department } = employee;

        if (
            !name.trim() ||
            !email.trim() ||
            !role.trim() ||
            !department.trim()
        ) {
            alert("Please fill in all required fields");
            return;
        }

        const newEmployee = {
            ...employee,
            id: crypto.randomUUID()
        };

        handleAddEmployee(newEmployee);
        setEmployee(initialFormState);
    };

    return (

        <Paper
            elevation={3}
            sx={{
                maxWidth: "500px",
                margin: "30px auto",
                padding: 4,
                borderRadius: 3
            }}
        >

            <Stack spacing={3}>

                {/* Form Heading */}
                <Box sx={{ textAlign: "center", marginBottom: 3 }}>

                    <PersonAddAlt1Icon
                        color="primary"
                        sx={{ fontSize: 45 }}
                    />

                    <Typography variant="h5" fontWeight="bold">
                        Add New Employee
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        Enter employee details below
                    </Typography>

                </Box>

                {/* Employee Form */}
                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    noValidate
                >

                    <Stack spacing={2.5}>

                        <TextField
                            fullWidth
                            label="Employee Name"
                            name="name"
                            value={employee.name}
                            onChange={handleChange}
                            placeholder="Enter employee name"
                            required
                        />

                        <TextField
                            fullWidth
                            label="Email Address"
                            name="email"
                            type="email"
                            value={employee.email}
                            onChange={handleChange}
                            placeholder="Enter email address"
                            required
                        />
                        {/* 
                        <TextField
                            fullWidth
                            label="Designation"
                            name="role"
                            value={employee.role}
                            onChange={handleChange}
                            placeholder="Enter employee designation"
                        /> */}


                        {/* // MUI select options for department and role */}
                        <FormControl fullWidth>
                            <InputLabel id="department-label">Department</InputLabel>
                            <Select
                                labelId="department-label"
                                label="Department"
                                name="department"
                                value={employee.department}
                                onChange={handleChange}
                            >
                                <MenuItem value="" disabled>
                                    Select Department
                                </MenuItem>
                                <MenuItem value="HR">HR</MenuItem>
                                <MenuItem value="Engineering">Engineering</MenuItem>
                                <MenuItem value="Sales">Sales</MenuItem>
                                <MenuItem value="Marketing">Marketing</MenuItem>
                            </Select>
                        </FormControl>

                        <FormControl fullWidth>
                            <InputLabel id="role-label">Role</InputLabel>
                            <Select
                                labelId="role-label"
                                label="Role"
                                name="role"
                                value={employee.role}
                                onChange={handleChange}
                            >
                                <MenuItem value="" disabled>
                                    Select Role
                                </MenuItem>
                                <MenuItem value="Manager">Manager</MenuItem>
                                <MenuItem value="Developer">Developer</MenuItem>
                                <MenuItem value="Designer">Designer</MenuItem>
                                <MenuItem value="Salesperson">Salesperson</MenuItem>
                            </Select>
                        </FormControl>

                        {/* //MUI Checkbox with option to set employee as active or inactive */}

                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={employee.active}
                                    onChange={(e) => setEmployee(prevEmployee => ({
                                        ...prevEmployee,
                                        active: e.target.checked
                                    }))}
                                />
                            }
                            label="Active"
                        />


                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            fullWidth
                            startIcon={<PersonAddAlt1Icon />}
                            sx={{
                                padding: 1.3,
                                fontWeight: "bold",
                                textTransform: "none"
                            }}
                        >
                            Add Employee
                        </Button>

                    </Stack>

                </Box>

            </Stack>

        </Paper>
    );
};

export default EmployeeForm;
